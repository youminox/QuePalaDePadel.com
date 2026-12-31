import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_SEARCH_QUERIES_PER_CALL = 6;
const MAX_ASINS_PER_CALL = 10;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariation[];
}

export interface AmazonSearchResponse {
  ok: boolean;
  live: boolean;
  reason?: string;
  results: AmazonLiveItem[];
}

export interface AmazonVariationsResponse {
  ok: boolean;
  live: boolean;
  reason?: string;
  dimensions: string[];
  variations: AmazonVariation[];
}

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResponse>>();
const bundleInFlight = new Map<string, Promise<AmazonBundleResponse>>();

const searchCache = new Map<string, CacheEntry<AmazonSearchResponse>>();
const searchInFlight = new Map<string, Promise<AmazonSearchResponse>>();

const variationsCache = new Map<string, CacheEntry<AmazonVariationsResponse>>();
const variationsInFlight = new Map<string, Promise<AmazonVariationsResponse>>();

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function fetchSingleBundleChunk(payload: {
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
  partner_tag: string;
}): Promise<AmazonBundleResponse> {
  const cacheKey = JSON.stringify(payload);
  const now = Date.now();
  const cached = bundleCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const pending = bundleInFlight.get(cacheKey);
  if (pending) return pending;

  const promise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: payload.partner_tag,
          asins: payload.asins,
          search_queries: payload.search_queries,
          variation_asin: payload.variation_asin || "",
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      const json = await res.json().catch(() => ({}));
      const normalized: AmazonBundleResponse = {
        ok: Boolean(res.ok && json?.ok),
        live: Boolean(json?.live),
        reason: typeof json?.reason === "string" ? json.reason : undefined,
        items:
          json?.items && typeof json.items === "object"
            ? (json.items as Record<string, AmazonLiveItem>)
            : {},
        searches:
          json?.searches && typeof json.searches === "object"
            ? (json.searches as Record<string, AmazonLiveItem[]>)
            : {},
        dimensions: Array.isArray(json?.dimensions)
          ? (json.dimensions as string[])
          : [],
        variations: Array.isArray(json?.variations)
          ? (json.variations as AmazonVariation[])
          : [],
      };

      bundleCache.set(cacheKey, {
        data: normalized,
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
      });
      return normalized;
    } catch {
      return {
        ok: false,
        live: false,
        reason: "network_error",
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
      };
    } finally {
      bundleInFlight.delete(cacheKey);
    }
  })();

  bundleInFlight.set(cacheKey, promise);
  return promise;
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  if (cleanAsins.length === 0 && cleanQueries.length === 0 && !cleanVarAsin) {
    return {
      ok: true,
      live: false,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const asinChunks = chunkArray(cleanAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(cleanQueries, MAX_SEARCH_QUERIES_PER_CALL);
  const totalChunks = Math.max(asinChunks.length, queryChunks.length, 1);

  const chunkCalls: Promise<AmazonBundleResponse>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    chunkCalls.push(
      fetchSingleBundleChunk({
        asins: asinChunks[i] || [],
        search_queries: queryChunks[i] || [],
        variation_asin: i === 0 ? cleanVarAsin : "",
        partner_tag: partnerTag,
      })
    );
  }

  const responses = await Promise.all(chunkCalls);
  const mergedItems: Record<string, AmazonLiveItem> = {};
  const mergedSearches: Record<string, AmazonLiveItem[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonVariation[] = [];
  let anyLive = false;
  let allOk = true;
  let firstReason: string | undefined;

  for (const r of responses) {
    if (!r.ok) allOk = false;
    if (r.live) anyLive = true;
    if (!firstReason && r.reason) firstReason = r.reason;
    Object.assign(mergedItems, r.items);
    Object.assign(mergedSearches, r.searches);
    if (r.variations.length > 0 && mergedVariations.length === 0) {
      mergedVariations = r.variations;
      mergedDimensions = r.dimensions;
    }
  }

  return {
    ok: allOk,
    live: anyLive,
    reason: anyLive ? undefined : firstReason,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
  };
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 3,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonSearchResponse> {
  const clean = keywords.trim();
  if (!clean) return { ok: true, live: false, results: [] };

  const key = `${partnerTag}:${limit}:${clean.toLowerCase()}`;
  const cached = searchCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const pending = searchInFlight.get(key);
  if (pending) return pending;

  const promise = (async (): Promise<AmazonSearchResponse> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "search",
          country: "ES",
          partner_tag: partnerTag,
          keywords: clean,
          limit: Math.min(Math.max(limit, 1), 6),
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      const json = await res.json().catch(() => ({}));
      const normalized: AmazonSearchResponse = {
        ok: Boolean(res.ok && json?.ok),
        live: Boolean(json?.live),
        reason: typeof json?.reason === "string" ? json.reason : undefined,
        results: Array.isArray(json?.results)
          ? (json.results as AmazonLiveItem[])
          : [],
      };
      searchCache.set(key, {
        data: normalized,
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
      });
      return normalized;
    } catch {
      return { ok: false, live: false, reason: "network_error", results: [] };
    } finally {
      searchInFlight.delete(key);
    }
  })();

  searchInFlight.set(key, promise);
  return promise;
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonVariationsResponse> {
  const cleanAsin = asin.trim().toUpperCase();
  if (!ASIN_RE.test(cleanAsin)) {
    return { ok: true, live: false, dimensions: [], variations: [] };
  }

  const key = `${partnerTag}:${cleanAsin}`;
  const cached = variationsCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const pending = variationsInFlight.get(key);
  if (pending) return pending;

  const promise = (async (): Promise<AmazonVariationsResponse> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          asin: cleanAsin,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      const json = await res.json().catch(() => ({}));
      const normalized: AmazonVariationsResponse = {
        ok: Boolean(res.ok && json?.ok),
        live: Boolean(json?.live),
        reason: typeof json?.reason === "string" ? json.reason : undefined,
        dimensions: Array.isArray(json?.dimensions)
          ? (json.dimensions as string[])
          : [],
        variations: Array.isArray(json?.variations)
          ? (json.variations as AmazonVariation[])
          : [],
      };
      variationsCache.set(key, {
        data: normalized,
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
      });
      return normalized;
    } catch {
      return {
        ok: false,
        live: false,
        reason: "network_error",
        dimensions: [],
        variations: [],
      };
    } finally {
      variationsInFlight.delete(key);
    }
  })();

  variationsInFlight.set(key, promise);
  return promise;
}

export function formatAmazonTimestamp(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(dt);
  } catch {
    return null;
  }
}
