"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  liveHref?: string | null;
  compact?: boolean;
  className?: string;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  liveHref,
  compact = false,
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onChange);
    return () => window.removeEventListener("qpdp-region-change", onChange);
  }, []);

  const href =
    region === "ES" && liveHref
      ? liveHref
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#c8101a] font-black text-white shadow-sm transition-all duration-300 hover:scale-[1.03] hover:bg-[#a90c15] ${
        compact ? "px-4 py-2 text-xs" : "px-6 py-3 text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[11px] font-black text-white">
        →
      </span>
      <span>{label || `Ver precio en ${storeName}`}</span>
    </a>
  );
}
