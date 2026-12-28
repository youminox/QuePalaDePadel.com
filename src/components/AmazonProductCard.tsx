"use client";

import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  index,
}: {
  product: ArticleProduct;
  index?: number;
}) {
  return (
    <article className="qpdp-card rounded-3xl border border-[#100d0c]/12 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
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
            {product.priceRange && (
              <span className="inline-flex rounded-full border border-[#100d0c]/15 bg-[#f6efe9] px-2.5 py-0.5 text-xs font-semibold text-[#7a4a00]">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="mt-2.5 text-2xl font-black tracking-[-0.03em] text-[#100d0c]">
            {product.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#0a2a9c]">
            Ideal para: <span className="text-[#100d0c]">{product.bestFor}</span>
          </p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
        />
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
          Enlace de afiliado Amazon geolocalizado (España / USA-Latam)
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          compact
        />
      </div>
    </article>
  );
}
