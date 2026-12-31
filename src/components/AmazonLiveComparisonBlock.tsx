"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonTimestamp,
  type AmazonBundleResponse,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
  isSingleProduct?: boolean;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
  isSingleProduct = false,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);
  const [firstProductVariations, setFirstProductVariations] = useState<{
    dimensions: string[];
    variations: AmazonVariation[];
  }>({ dimensions: [], variations: [] });

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onChange);
    return () => window.removeEventListener("qpdp-region-change", onChange);
  }, []);

  const requestKey = useMemo(
    () => products.map((p) => `${p.asinES || ""}:${p.queryES}`).join("|"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;

    let cancelled = false;
    const asins = products
      .map((p) => p.asinES)
      .filter((a): a is string => Boolean(a));
    const searchQueries = products
      .filter((p) => p.queryES)
      .map((p) => p.queryES);
    const primaryVariationAsin = products[0]?.asinES || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: primaryVariationAsin,
    }).then((res) => {
      if (cancelled) return;
      setBundle(res);

      if (res.variations.length > 0) {
        setFirstProductVariations({
          dimensions: res.dimensions,
          variations: res.variations,
        });
      } else if (isSingleProduct || products.length > 0) {
        const firstResolved =
          (products[0]?.asinES && res.items[products[0].asinES.toUpperCase()]) ||
          res.searches[products[0]?.queryES]?.[0] ||
          null;
        if (firstResolved?.asin && firstResolved.asin !== primaryVariationAsin) {
          fetchAmazonVariations(firstResolved.asin).then((vRes) => {
            if (!cancelled && vRes.live && vRes.variations.length > 1) {
              setFirstProductVariations({
                dimensions: vRes.dimensions,
                variations: vRes.variations,
              });
            }
          });
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, requestKey, products, isSingleProduct]);

  const resolvedRows = useMemo(() => {
    return products.map((prod) => {
      if (region !== "ES" || !bundle || !bundle.live) {
        return {
          product: prod,
          liveItem: null as AmazonLiveItem | null,
          alternatives: [] as AmazonLiveItem[],
        };
      }
      const byAsin = prod.asinES
        ? bundle.items[prod.asinES.trim().toUpperCase()] || null
        : null;
      const searchHits = bundle.searches[prod.queryES] || [];
      const liveItem = byAsin || searchHits[0] || null;
      const alternatives = searchHits.filter(
        (h) => !liveItem || h.asin !== liveItem.asin
      );
      return { product: prod, liveItem, alternatives };
    });
  }, [products, region, bundle]);

  const latestTimestamp = useMemo(() => {
    if (region !== "ES") return null;
    for (const row of resolvedRows) {
      if (row.liveItem?.price_display && row.liveItem?.fetched_at) {
        return formatAmazonTimestamp(row.liveItem.fetched_at);
      }
    }
    return null;
  }, [region, resolvedRows]);

  if (products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
          {region === "ES" && latestTimestamp && (
            <p className="mt-1 text-xs font-semibold text-emerald-800">
              ● Datos en directo de Amazon España actualizados ({latestTimestamp})
            </p>
          )}
        </div>

        {products.length > 1 && (
          <div
            role="tablist"
            aria-label="Modo de visualización de modelos"
            className="inline-flex rounded-full border border-[#100d0c]/15 bg-[#f6efe9] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-black transition-all ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-white shadow-xs"
                  : "text-[#3b332f] hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-black transition-all ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-white shadow-xs"
                  : "text-[#3b332f] hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {resolvedRows.map(({ product, liveItem, alternatives }, idx) => (
            <AmazonProductCard
              key={product.name}
              product={product}
              index={idx}
              region={region}
              liveItem={liveItem}
              alternatives={alternatives}
              variations={idx === 0 ? firstProductVariations.variations : []}
              variationDimensions={
                idx === 0 ? firstProductVariations.dimensions : []
              }
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="qpdp-table-wrap">
            <table className="qpdp-table">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Especificaciones</th>
                  <th>Ideal para</th>
                  {region === "ES" && latestTimestamp && <th>Amazon.es</th>}
                  <th>Enlace</th>
                </tr>
              </thead>
              <tbody>
                {resolvedRows.map(({ product, liveItem }, idx) => {
                  const hasLivePrice = Boolean(
                    region === "ES" && liveItem?.price_display
                  );
                  const thumb =
                    region === "ES"
                      ? liveItem?.image_medium_url || liveItem?.image_large_url
                      : null;

                  return (
                    <tr key={product.name}>
                      <td>
                        <div className="flex items-center gap-3">
                          {thumb && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                              <img
                                src={thumb}
                                alt={product.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <span className="inline-flex rounded-full bg-[#100d0c] px-2 py-0.5 text-[10px] font-black text-[#ece0d8]">
                              #{idx + 1}
                            </span>
                            {product.badge && (
                              <span className="ml-1.5 inline-flex rounded-full bg-[#ece0d8] px-2 py-0.5 text-[10px] font-black text-[#100d0c]">
                                {product.badge}
                              </span>
                            )}
                            <p className="mt-1 font-black text-[#100d0c]">
                              {product.name}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="text-xs leading-relaxed text-[#3b332f]">
                        {product.weightGrams && (
                          <p>
                            <strong>Peso:</strong> {product.weightGrams}
                          </p>
                        )}
                        {product.shapeAndBalance && (
                          <p>
                            <strong>Forma:</strong> {product.shapeAndBalance}
                          </p>
                        )}
                        {product.materialOrTech && (
                          <p>
                            <strong>Material:</strong> {product.materialOrTech}
                          </p>
                        )}
                      </td>

                      <td className="text-xs leading-relaxed text-[#29221f]">
                        {product.bestFor}
                      </td>

                      {region === "ES" && latestTimestamp && (
                        <td className="whitespace-nowrap">
                          {hasLivePrice ? (
                            <div className="space-y-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="text-base font-black text-[#100d0c]">
                                  {liveItem!.price_display}
                                </span>
                                {liveItem!.list_price_display &&
                                  liveItem!.list_price_display !==
                                    liveItem!.price_display && (
                                    <span className="text-xs text-[#5b504a] line-through">
                                      {liveItem!.list_price_display}
                                    </span>
                                  )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1">
                                {typeof liveItem!.savings_percentage ===
                                  "number" &&
                                  liveItem!.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black text-white">
                                      -{liveItem!.savings_percentage}%
                                    </span>
                                  )}
                                {liveItem!.in_stock && (
                                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-900">
                                    ✓ En stock
                                  </span>
                                )}
                                {liveItem!.is_out_of_stock && (
                                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                                    Sin stock
                                  </span>
                                )}
                              </div>
                            </div>
                          ) : liveItem?.is_out_of_stock ? (
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-900">
                              Temporalmente sin stock
                            </span>
                          ) : (
                            <span className="text-xs text-[#5b504a]">
                              Consultar en Amazon.es
                            </span>
                          )}
                        </td>
                      )}

                      <td className="whitespace-nowrap">
                        <AmazonButton
                          queryES={product.queryES}
                          queryUS={product.queryUS}
                          asinES={liveItem?.asin || product.asinES}
                          asinUS={product.asinUS}
                          liveHref={
                            region === "ES" ? liveItem?.detail_page_url : null
                          }
                          compact
                          label="Ver en Amazon"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {region === "ES" && latestTimestamp && (
            <p className="text-xs text-[#5b504a]">
              Precios y disponibilidad de Amazon.es consultados el{" "}
              {latestTimestamp}. Los precios y la disponibilidad están sujetos a
              cambios.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
