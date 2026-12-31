"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonSearch,
  formatAmazonTimestamp,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonStoreRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonVariation[];
  variationDimensions?: string[];
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [extraAlternatives, setExtraAlternatives] = useState<AmazonLiveItem[]>([]);

  useEffect(() => {
    if (regionProp) return;
    setInternalRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setInternalRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onChange);
    return () => window.removeEventListener("qpdp-region-change", onChange);
  }, [regionProp]);

  const region = regionProp ?? internalRegion;
  const isES = region === "ES";

  const activeVariation =
    isES && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const activeAsin = activeVariation?.asin || liveItem?.asin || product.asinES || null;
  const activeImageUrl = isES
    ? activeVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;
  const activePriceDisplay = isES
    ? activeVariation
      ? activeVariation.price_display
      : liveItem?.price_display || null
    : null;
  const activeListPriceDisplay = isES
    ? activeVariation
      ? activeVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;
  const activeSavingsPct = isES
    ? activeVariation
      ? activeVariation.savings_percentage
      : liveItem?.savings_percentage || null
    : null;
  const activeInStock = isES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeLiveUrl = isES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const formattedFetchedAt =
    isES && activePriceDisplay && liveItem?.fetched_at
      ? formatAmazonTimestamp(liveItem.fetched_at)
      : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  const inStockAlternatives = [...alternatives, ...extraAlternatives].filter(
    (item, idx, arr) =>
      item.in_stock &&
      item.asin !== activeAsin &&
      arr.findIndex((x) => x.asin === item.asin) === idx
  );

  useEffect(() => {
    if (!isES || !activeOutOfStock) return;
    if (alternatives.some((a) => a.in_stock && a.asin !== activeAsin)) return;
    let cancelled = false;
    fetchAmazonSearch(product.queryES, 3).then((res) => {
      if (!cancelled && res.live && res.results.length > 0) {
        setExtraAlternatives(res.results);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isES, activeOutOfStock, alternatives, activeAsin, product.queryES]);

  const showLivePriceBlock = Boolean(isES && activePriceDisplay);

  return (
    <article className="qpdp-card rounded-3xl border border-[#100d0c]/12 bg-white p-5 sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {activeImageUrl && !imgFailed && (
          <a
            href={activeLiveUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="mx-auto flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3 shadow-xs transition-transform hover:scale-[1.02] sm:mx-0"
          >
            <img
              src={activeImageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] text-xs font-black text-[#ece0d8]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#ece0d8] px-3 py-1 text-xs font-black uppercase tracking-wide text-[#100d0c]">
                    {product.badge}
                  </span>
                )}
                {showLivePriceBlock && activeInStock && (
                  <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-black text-emerald-900">
                    ✓ En stock
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 text-2xl font-black tracking-[-0.03em] text-[#100d0c]">
                {product.name}
              </h3>

              <p className="mt-1 text-sm font-semibold text-[#0a2a9c]">
                Ideal para: <span className="text-[#100d0c]">{product.bestFor}</span>
              </p>

              {showLivePriceBlock && (
                <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                    {activePriceDisplay}
                  </span>
                  {activeListPriceDisplay &&
                    activeListPriceDisplay !== activePriceDisplay && (
                      <span className="text-sm font-semibold text-[#5b504a] line-through">
                        {activeListPriceDisplay}
                      </span>
                    )}
                  {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                    <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-black text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}
            </div>

            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={activeAsin || product.asinES}
              asinUS={product.asinUS}
              liveHref={activeLiveUrl}
              label={
                showLivePriceBlock
                  ? "Ver oferta en Amazon.es"
                  : undefined
              }
            />
          </div>

          {isES && variations.length > 1 && (
            <div className="mt-4 rounded-2xl border border-[#100d0c]/10 bg-[#f6efe9]/70 p-3.5">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#7a4a00]">
                {variationDimensions.length > 0
                  ? `Opciones en Amazon.es (${variationDimensions.join(" / ")})`
                  : "Versiones disponibles en Amazon.es"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.map((v) => {
                  const isSelected = activeAsin === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-black transition-all ${
                        isSelected
                          ? "border-[#100d0c] bg-[#100d0c] text-white"
                          : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && (
                        <span className="ml-1.5 opacity-80">{v.price_display}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {isES && activeOutOfStock && (
            <div className="mt-4 rounded-2xl border border-amber-500/40 bg-amber-50 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-amber-900">
                ⚠ Temporalmente sin stock en Amazon España
              </p>
              <p className="mt-1 text-xs text-amber-950/85">
                Este modelo concreto no muestra disponibilidad inmediata en este momento.
                {inStockAlternatives.length > 0
                  ? " Aquí tienes alternativas reales disponibles en stock ahora mismo:"
                  : " Puedes comprobar otros vendedores o fechas de reposición directamente en Amazon."}
              </p>

              {inStockAlternatives.length > 0 && (
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {inStockAlternatives.slice(0, 3).map((alt) => (
                    <a
                      key={alt.asin}
                      href={alt.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                    >
                      {(alt.image_medium_url || alt.image_large_url) && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                          <img
                            src={alt.image_medium_url || alt.image_large_url || ""}
                            alt={alt.title || product.name}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[11px] font-black leading-tight text-[#100d0c]">
                          {alt.title || "Alternativa en Amazon.es"}
                        </p>
                        {alt.price_display && (
                          <p className="mt-1 text-xs font-black text-emerald-800">
                            {alt.price_display} · ✓ En stock
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {(product.weightGrams || product.shapeAndBalance || product.materialOrTech) && (
        <div className="mt-4 grid gap-3 rounded-2xl bg-[#f6efe9] p-4 sm:grid-cols-3">
          {product.weightGrams && (
            <div>
              <span className="block text-[11px] font-black uppercase tracking-wider text-[#7a4a00]">
                Peso / Rango
              </span>
              <span className="text-sm font-black text-[#100d0c]">{product.weightGrams}</span>
            </div>
          )}
          {product.shapeAndBalance && (
            <div>
              <span className="block text-[11px] font-black uppercase tracking-wider text-[#7a4a00]">
                Forma y Balance
              </span>
              <span className="text-sm font-black text-[#100d0c]">{product.shapeAndBalance}</span>
            </div>
          )}
          {product.materialOrTech && (
            <div>
              <span className="block text-[11px] font-black uppercase tracking-wider text-[#7a4a00]">
                Material / Núcleo
              </span>
              <span className="text-sm font-black text-[#100d0c]">{product.materialOrTech}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-[16px] leading-relaxed text-[#29221f]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#100d0c]/12 bg-[#f6efe9] px-3 py-1 text-xs font-semibold text-[#3b332f]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/12 bg-emerald-50/75 p-4">
          <p className="text-xs font-black uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/12 bg-amber-50/75 p-4">
          <p className="text-xs font-black uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-black text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs text-[#5b504a]">
          {formattedFetchedAt
            ? `Precio y disponibilidad en Amazon.es actualizados el ${formattedFetchedAt}. Sujetos a cambios.`
            : "Enlace de afiliado Amazon geolocalizado (España / USA-Latam)"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsin || product.asinES}
          asinUS={product.asinUS}
          liveHref={activeLiveUrl}
          compact
        />
      </div>
    </article>
  );
}
