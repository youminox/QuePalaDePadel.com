"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onRegionChange);
    return () => window.removeEventListener("qpdp-region-change", onRegionChange);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
      return;
    }
    const update = () => {
      const stageH = window.innerHeight || 800;
      setSolid(window.scrollY > stageH * 6.5);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  const toggleRegion = () => {
    const next: AmazonStoreRegion = region === "ES" ? "US" : "ES";
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className={`ravel-nav ${isHome ? (solid ? "solid" : "") : "inner"}`}>
      <Link href={isHome ? "#top" : "/"} className="ravel-logo">
        QuePala<span className="text-[#c8101a]">.</span>
      </Link>

      <nav aria-label="Navegación principal" className="ravel-links">
        <Link href={isHome ? "#recomendador" : "/recomendador/"}>Recomendador</Link>
        <Link href={isHome ? "#destacados" : "/guias/"} className="hidden sm:inline">
          Rankings
        </Link>
        <Link href={isHome ? "#categorias" : "/mapa-del-sitio/"} className="hidden md:inline">
          Categorías
        </Link>
        <Link href="/guias/">Guías</Link>
        <button
          type="button"
          onClick={toggleRegion}
          title="Cambiar tienda de Amazon (España / USA-Latam)"
          className="rounded-full border border-[#100d0c]/20 bg-white/75 px-3 py-1 text-xs font-black text-[#100d0c] backdrop-blur-xs transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
        >
          {region === "ES" ? "🇪🇸 ES" : "🌎 US/Latam"}
        </button>
      </nav>
    </header>
  );
}
