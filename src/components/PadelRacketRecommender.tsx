"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonTimestamp,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

type Level = "principiante" | "intermedio" | "avanzado";
type Style = "control" | "polivalente" | "potencia";
type WeightArm = "ligera" | "estandar" | "pesada" | "epicondilitis";
type Shape = "cualquiera" | "redonda" | "lagrima" | "diamante";
type Balance = "automatico" | "bajo" | "medio" | "alto";
type Budget = "bajo" | "medio" | "alto";

interface RacketSpec {
  id: string;
  name: string;
  brand: string;
  slug: string;
  levels: Level[];
  style: Style;
  shape: "redonda" | "lagrima" | "diamante";
  balance: "bajo" | "medio" | "alto";
  weightLabel: string;
  weightClass: "ligera" | "estandar" | "pesada";
  armFriendly: boolean;
  budget: Budget;
  priceLabel: string;
  faceAndCore: string;
  why: string;
  queryES: string;
  queryUS: string;
}

const RACKETS: RacketSpec[] = [
  {
    id: "head-flash-pro",
    name: "Head Flash Pro",
    brand: "Head",
    slug: "head-flash-pro-analisis",
    levels: ["principiante", "intermedio"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "360–365 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "bajo",
    priceLabel: "55 – 85 € / $",
    faceAndCore: "Fibra de vidrio · Power Foam",
    why: "Salida de bola inmediata sin esfuerzo técnico y amplio punto dulce para progresar desde el primer partido.",
    queryES: "pala padel Head Flash Pro",
    queryUS: "Head Flash Pro padel racket",
  },
  {
    id: "bullpadel-indiga-ctr",
    name: "Bullpadel Indiga CTR",
    brand: "Bullpadel",
    slug: "bullpadel-indiga-ctr-analisis",
    levels: ["principiante"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "355–365 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "bajo",
    priceLabel: "55 – 80 € / $",
    faceAndCore: "Polyglass · SoftEva",
    why: "Molde redondo ultraligero con zona Grip Zone que ayuda a colocar la empuñadura y evitar fallos no forzados.",
    queryES: "pala padel Bullpadel Indiga CTR",
    queryUS: "Bullpadel Indiga CTR padel racket",
  },
  {
    id: "adidas-drive-light",
    name: "Adidas Drive Light",
    brand: "Adidas",
    slug: "adidas-drive-light-analisis",
    levels: ["principiante"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "345–360 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "bajo",
    priceLabel: "60 – 85 € / $",
    faceAndCore: "Fibra de vidrio · EVA Soft Performance",
    why: "Peso reducido muy agradecido para muñeca y codo en tus primeros meses aprendiendo globo y bandeja.",
    queryES: "pala padel Adidas Drive Light",
    queryUS: "Adidas Drive Light padel racket",
  },
  {
    id: "nox-x-one",
    name: "Nox X-One",
    brand: "Nox",
    slug: "nox-x-one-analisis",
    levels: ["principiante", "intermedio"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "360–368 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "bajo",
    priceLabel: "65 – 90 € / $",
    faceAndCore: "Fibra de vidrio 3K · HR3 Core",
    why: "Tacto clásico Nox con goma HR3 de gran memoria: controla globos profundos con una relación calidad-precio imbatible.",
    queryES: "pala padel Nox X-One",
    queryUS: "Nox X-One padel racket",
  },
  {
    id: "nox-ml10-pro-cup",
    name: "Nox ML10 Pro Cup",
    brand: "Nox",
    slug: "nox-ml10-pro-cup-analisis",
    levels: ["principiante", "intermedio", "avanzado"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "360–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "medio",
    priceLabel: "105 – 155 € / $",
    faceAndCore: "Fiber Glass Silver · HR3 Core",
    why: "El icono de Miguel Lamperti: punto dulce gigantesco, confort extremo para el codo y control quirúrgico desde el fondo.",
    queryES: "pala padel Nox ML10 Pro Cup",
    queryUS: "Nox ML10 Pro Cup padel racket",
  },
  {
    id: "royal-padel-m27-poly",
    name: "Royal Padel M27 Poly",
    brand: "Royal Padel",
    slug: "royal-padel-m27-poly-analisis",
    levels: ["intermedio", "avanzado"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "360–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "alto",
    priceLabel: "190 – 260 € / $",
    faceAndCore: "Carbono 3K · Polietileno blando",
    why: "Referencia absoluta contra la epicondilitis: su núcleo de polietileno absorbe casi el 100% de las vibraciones dañinas.",
    queryES: "pala padel Royal Padel M27 Poly",
    queryUS: "Royal Padel M27 Poly padel racket",
  },
  {
    id: "royal-padel-790-whip",
    name: "Royal Padel 790 Whip Polietileno",
    brand: "Royal Padel",
    slug: "royal-padel-790-whip-polietileno-analisis",
    levels: ["principiante", "intermedio"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "355–365 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "medio",
    priceLabel: "120 – 160 € / $",
    faceAndCore: "Fibra de vidrio aluminizada · Polietileno",
    why: "Absorción anti-vibraciones con sistema Shock Absorption para jugadores con molestias de hombro o codo en evolución.",
    queryES: "pala padel Royal Padel 790 Whip Polietileno",
    queryUS: "Royal Padel 790 Whip padel racket",
  },
  {
    id: "head-zephyr-ul",
    name: "Head Zephyr UL",
    brand: "Head",
    slug: "head-zephyr-ul-analisis",
    levels: ["principiante", "intermedio"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "340 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "medio",
    priceLabel: "90 – 135 € / $",
    faceAndCore: "Graphene 360+ · Comfort Foam",
    why: "Una de las palas más ligeras del mercado (340 g reales) con Comfort Foam para máxima velocidad en red y cero sobrecarga.",
    queryES: "pala padel Head Zephyr UL",
    queryUS: "Head Zephyr UL padel racket",
  },
  {
    id: "nox-equation-advanced",
    name: "Nox Equation Advanced",
    brand: "Nox",
    slug: "nox-equation-advanced-analisis",
    levels: ["principiante", "intermedio"],
    style: "polivalente",
    shape: "redonda",
    balance: "medio",
    weightLabel: "360–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "medio",
    priceLabel: "95 – 140 € / $",
    faceAndCore: "Fibra de vidrio 3K · HR3 + AVS",
    why: "Líder en relación calidad-precio para nivel intermedio: rugosidad 3D, sistema antivibración AVS y manejo facilísimo.",
    queryES: "pala padel Nox Equation Advanced",
    queryUS: "Nox Equation Advanced padel racket",
  },
  {
    id: "adidas-rx-series",
    name: "Adidas RX Series",
    brand: "Adidas",
    slug: "adidas-rx-series-analisis",
    levels: ["principiante", "intermedio"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "360–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "bajo",
    priceLabel: "75 – 95 € / $",
    faceAndCore: "Fibra de vidrio · EVA Soft Performance",
    why: "Estabilidad estructural Structural Power a precio contenido para pasar de nivel iniciación a partidos de club.",
    queryES: "pala padel Adidas RX Series",
    queryUS: "Adidas RX Series padel racket",
  },
  {
    id: "babolat-counter-vertuo",
    name: "Babolat Counter Vertuo",
    brand: "Babolat",
    slug: "babolat-counter-vertuo-analisis",
    levels: ["principiante", "intermedio"],
    style: "control",
    shape: "redonda",
    balance: "medio",
    weightLabel: "350 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "medio",
    priceLabel: "95 – 145 € / $",
    faceAndCore: "Soft Fiber · Black EVA elástica",
    why: "Peso muy ligero (350 g) con enorme tolerancia en defensa para devolver bolas difíciles y contraatacar sin cansancio.",
    queryES: "pala padel Babolat Counter Vertuo",
    queryUS: "Babolat Counter Vertuo padel racket",
  },
  {
    id: "bullpadel-ionic-control",
    name: "Bullpadel Ionic Control",
    brand: "Bullpadel",
    slug: "bullpadel-ionic-control-analisis",
    levels: ["intermedio"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "365–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "medio",
    priceLabel: "110 – 155 € / $",
    faceAndCore: "Glaphite (carbono+vidrio) · MultiEva",
    why: "Puente XForce y caras Glaphite que unen la nobleza de la fibra de vidrio con el nervio del carbono en volea.",
    queryES: "pala padel Bullpadel Ionic Control",
    queryUS: "Bullpadel Ionic Control padel racket",
  },
  {
    id: "adidas-cross-it-light",
    name: "Adidas Cross It Light",
    brand: "Adidas",
    slug: "adidas-cross-it-light-analisis",
    levels: ["intermedio", "avanzado"],
    style: "control",
    shape: "redonda",
    balance: "bajo",
    weightLabel: "345–360 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "alto",
    priceLabel: "180 – 250 € / $",
    faceAndCore: "Carbono Aluminizado 24K · EVA Soft Energy",
    why: "La pala de Marta Ortega: agilidad explosiva gracias a su peso ligero y aerodinámica Dynamic Air Flow en la red.",
    queryES: "pala padel Adidas Cross It Light",
    queryUS: "Adidas Cross It Light padel racket",
  },
  {
    id: "bullpadel-flow-woman",
    name: "Bullpadel Flow Woman",
    brand: "Bullpadel",
    slug: "bullpadel-flow-woman-analisis",
    levels: ["intermedio", "avanzado"],
    style: "potencia",
    shape: "diamante",
    balance: "medio",
    weightLabel: "350–360 g",
    weightClass: "ligera",
    armFriendly: true,
    budget: "medio",
    priceLabel: "130 – 175 € / $",
    faceAndCore: "Fibrix · MultiEva + Vibradrive",
    why: "Potencia ligera (350–360 g) pensada para jugadoras y jugadores que buscan acelerar la bola sin sufrir con una pala pesada.",
    queryES: "pala padel Bullpadel Flow Woman",
    queryUS: "Bullpadel Flow Woman padel racket",
  },
  {
    id: "nox-at10-18k-alum",
    name: "Nox AT10 Luxury Genius 18K Alum",
    brand: "Nox",
    slug: "nox-at10-luxury-genius-18k-alum-analisis",
    levels: ["intermedio", "avanzado"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "360–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "alto",
    priceLabel: "210 – 295 € / $",
    faceAndCore: "Carbono 18K Aluminizado · MLD Black Eva",
    why: "La pala más equilibrada del circuito (Agustín Tapia): responde igual en frío y calor con control brillante y pegada fácil.",
    queryES: "pala padel Nox AT10 Luxury Genius 18K Alum",
    queryUS: "Nox AT10 Luxury Genius 18K Alum padel racket",
  },
  {
    id: "nox-at10-12k",
    name: "Nox AT10 Luxury Genius 12K",
    brand: "Nox",
    slug: "nox-at10-luxury-genius-12k-analisis",
    levels: ["avanzado"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "365–375 g",
    weightClass: "pesada",
    armFriendly: false,
    budget: "alto",
    priceLabel: "200 – 285 € / $",
    faceAndCore: "Carbono 12K · MLD Black Eva",
    why: "Tacto ligeramente más rígido y seco que la 18K Alum para jugadores avanzados que quieren máxima precisión al volear fuerte.",
    queryES: "pala padel Nox AT10 Luxury Genius 12K",
    queryUS: "Nox AT10 Luxury Genius 12K padel racket",
  },
  {
    id: "bullpadel-neuron",
    name: "Bullpadel Neuron",
    brand: "Bullpadel",
    slug: "bullpadel-neuron-analisis",
    levels: ["intermedio", "avanzado"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "365 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "alto",
    priceLabel: "190 – 270 € / $",
    faceAndCore: "Xtend Carbon 3K · MultiEva + Vibradrive",
    why: "La pala de Fede Chingotto: aceleración sin esfuerzo, puente antivibración Wave y control impecable para construir el punto.",
    queryES: "pala padel Bullpadel Neuron",
    queryUS: "Bullpadel Neuron padel racket",
  },
  {
    id: "head-speed-pro",
    name: "Head Speed Pro",
    brand: "Head",
    slug: "head-speed-pro-analisis",
    levels: ["intermedio", "avanzado"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "370 g",
    weightClass: "pesada",
    armFriendly: true,
    budget: "alto",
    priceLabel: "165 – 235 € / $",
    faceAndCore: "Híbrido carbono/vidrio · Power Foam + Auxetic",
    why: "Tecnología Auxetic con tacto elástico de enorme salida de bola para dominar transiciones rápidas de defensa a red.",
    queryES: "pala padel Head Speed Pro",
    queryUS: "Head Speed Pro padel racket",
  },
  {
    id: "siux-electra-st3",
    name: "Siux Electra ST3 Stupa Pro",
    brand: "Siux",
    slug: "siux-electra-st3-stupa-pro-analisis",
    levels: ["intermedio", "avanzado"],
    style: "polivalente",
    shape: "lagrima",
    balance: "medio",
    weightLabel: "360–370 g",
    weightClass: "estandar",
    armFriendly: true,
    budget: "alto",
    priceLabel: "175 – 250 € / $",
    faceAndCore: "Carbono 15K Textreme · EVA Hard + ShockOut",
    why: "Polivalencia ofensiva con acabado arena y antivibradores Dual Pro Grip de serie: sobresale en bandeja rápida y volea.",
    queryES: "pala padel Siux Electra ST3 Stupa Pro",
    queryUS: "Siux Electra ST3 Stupa Pro padel racket",
  },
  {
    id: "bullpadel-vertex-04",
    name: "Bullpadel Vertex 04",
    brand: "Bullpadel",
    slug: "bullpadel-vertex-04-analisis",
    levels: ["avanzado"],
    style: "potencia",
    shape: "diamante",
    balance: "alto",
    weightLabel: "365–375 g",
    weightClass: "pesada",
    armFriendly: false,
    budget: "alto",
    priceLabel: "195 – 285 € / $",
    faceAndCore: "Xtend Carbon 12K · MultiEva + Curvaktiv",
    why: "El superventas en ataque: chasis Curvaktiv con un 10% más de punto dulce que otras diamantes y rugosidad TopSpin.",
    queryES: "pala padel Bullpadel Vertex 04",
    queryUS: "Bullpadel Vertex 04 padel racket",
  },
  {
    id: "bullpadel-hack-04",
    name: "Bullpadel Hack 04",
    brand: "Bullpadel",
    slug: "bullpadel-hack-04-analisis",
    levels: ["avanzado"],
    style: "potencia",
    shape: "diamante",
    balance: "alto",
    weightLabel: "365–375 g",
    weightClass: "pesada",
    armFriendly: false,
    budget: "alto",
    priceLabel: "200 – 290 € / $",
    faceAndCore: "Tricarbon 18K · MultiEva + Total Channel",
    why: "Potencia dinámica pura (Paquito Navarro) diseñada para jugadores agresivos de revés que definen cada bola aérea.",
    queryES: "pala padel Bullpadel Hack 04",
    queryUS: "Bullpadel Hack 04 padel racket",
  },
  {
    id: "adidas-metalbone-3-4",
    name: "Adidas Metalbone 3.4",
    brand: "Adidas",
    slug: "adidas-metalbone-3-4-analisis",
    levels: ["intermedio", "avanzado"],
    style: "potencia",
    shape: "diamante",
    balance: "alto",
    weightLabel: "355–370 g (ajustable)",
    weightClass: "estandar",
    armFriendly: true,
    budget: "alto",
    priceLabel: "215 – 320 € / $",
    faceAndCore: "Carbono Aluminizado · EVA Soft Performance",
    why: "Sistema de pesos Weight & Balance personalizable para modular el balance según el rival, con goma elástica cómoda.",
    queryES: "pala padel Adidas Metalbone",
    queryUS: "Adidas Metalbone padel racket",
  },
  {
    id: "head-extreme-pro",
    name: "Head Extreme Pro (Coello)",
    brand: "Head",
    slug: "head-extreme-pro-arturo-coello-analisis",
    levels: ["avanzado"],
    style: "potencia",
    shape: "diamante",
    balance: "alto",
    weightLabel: "370 g",
    weightClass: "pesada",
    armFriendly: false,
    budget: "alto",
    priceLabel: "185 – 260 € / $",
    faceAndCore: "Carbono híbrido · Power Foam + Auxetic",
    why: "Máxima inercia en el remate x3 y bloqueo demoledor en la red para jugadores de revés con buena técnica y brazo fuerte.",
    queryES: "pala padel Head Extreme Pro",
    queryUS: "Head Extreme Pro padel racket",
  },
  {
    id: "babolat-technical-viper",
    name: "Babolat Technical Viper",
    brand: "Babolat",
    slug: "babolat-technical-viper-analisis",
    levels: ["avanzado"],
    style: "potencia",
    shape: "diamante",
    balance: "alto",
    weightLabel: "365 g",
    weightClass: "pesada",
    armFriendly: false,
    budget: "alto",
    priceLabel: "195 – 285 € / $",
    faceAndCore: "Carbono 12K · X-EVA triple densidad",
    why: "Tacto seco y explosivo con mango más largo para palanca extra en remates liftados y víboras con mucho efecto.",
    queryES: "pala padel Babolat Technical Viper",
    queryUS: "Babolat Technical Viper padel racket",
  },
];

export default function PadelRacketRecommender({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [level, setLevel] = useState<Level>("intermedio");
  const [style, setStyle] = useState<Style>("polivalente");
  const [weightArm, setWeightArm] = useState<WeightArm>("estandar");
  const [shape, setShape] = useState<Shape>("cualquiera");
  const [balance, setBalance] = useState<Balance>("automatico");
  const [budget, setBudget] = useState<Budget>("medio");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveSearches, setLiveSearches] = useState<Record<string, AmazonLiveItem[]>>({});
  const [isLive, setIsLive] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onChange);
    return () => window.removeEventListener("qpdp-region-change", onChange);
  }, []);

  const ranked = useMemo(() => {
    const scored = RACKETS.map((r) => {
      let score = 45;
      if (r.levels.includes(level)) score += 20;
      else if (level === "intermedio") score += 8;

      if (r.style === style) score += 18;
      else if (r.style === "polivalente" || style === "polivalente") score += 7;

      if (weightArm === "epicondilitis") {
        score += r.armFriendly ? 18 : -22;
        if (r.balance === "bajo") score += 6;
      } else if (r.weightClass === weightArm) {
        score += 10;
      }

      if (shape !== "cualquiera") {
        score += r.shape === shape ? 12 : -6;
      }

      if (balance !== "automatico") {
        score += r.balance === balance ? 10 : -5;
      }

      if (r.budget === budget) score += 14;
      else if (
        (budget === "medio" && r.budget === "bajo") ||
        (budget === "alto" && r.budget === "medio")
      ) {
        score += 5;
      } else if (budget === "bajo" && r.budget === "alto") {
        score -= 18;
      }

      const pct = Math.max(62, Math.min(99, Math.round(score)));
      return { racket: r, pct };
    });

    scored.sort((a, b) => b.pct - a.pct);
    return scored.slice(0, 3);
  }, [level, style, weightArm, shape, balance, budget]);

  const rankedQueryKey = useMemo(
    () => ranked.map((r) => r.racket.queryES).join("|"),
    [ranked]
  );

  useEffect(() => {
    if (region !== "ES") {
      setIsLive(false);
      return;
    }
    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: ranked.map((r) => r.racket.queryES),
    }).then((res) => {
      if (cancelled) return;
      if (res.live) {
        setLiveSearches((prev) => ({ ...prev, ...res.searches }));
        setIsLive(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region, rankedQueryKey, ranked]);

  const liveFetchedAt = useMemo(() => {
    if (region !== "ES" || !isLive) return null;
    for (const { racket } of ranked) {
      const hit = liveSearches[racket.queryES]?.[0];
      if (hit?.price_display && hit?.fetched_at) {
        return formatAmazonTimestamp(hit.fetched_at);
      }
    }
    return null;
  }, [region, isLive, ranked, liveSearches]);

  const tierLabel = (b: Budget) =>
    b === "bajo" ? "Gama Iniciación" : b === "medio" ? "Gama Media" : "Gama Alta";

  const pillBtn = (active: boolean) =>
    `rounded-full px-3.5 py-2 text-xs sm:text-sm font-black transition-all cursor-pointer border ${
      active
        ? "bg-[#100d0c] text-white border-[#100d0c] shadow-sm"
        : "bg-white text-[#100d0c] border-[#100d0c]/15 hover:border-[#c8101a] hover:text-[#c8101a]"
    }`;

  return (
    <section
      id="recomendador"
      className="scroll-mt-24 border-y border-[#100d0c]/12 bg-[#f6efe9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
            Herramienta Interactiva · 6 Variables Biomecánicas
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.055em] leading-[0.9] text-[#100d0c] sm:text-6xl">
            Recomendador de Pala de Pádel.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#3b332f]">
            Ajusta tu nivel, estilo de juego, peso, salud de codo, forma, balance y presupuesto. Comparamos al instante 24 modelos reales de Bullpadel, Nox, Adidas, Head, Babolat, Wilson, Siux y Royal Padel en Amazon.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* 6-Parameter Controls */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                1. Nivel de experiencia
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    ["principiante", "Principiante (1.0–2.5)"],
                    ["intermedio", "Intermedio (3.0–4.5)"],
                    ["avanzado", "Avanzado / Pro (5.0+)"],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setLevel(v)}
                    className={pillBtn(level === v)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                2. Estilo de juego
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    ["control", "🎯 Control y Precisión"],
                    ["polivalente", "⚖️ Polivalente"],
                    ["potencia", "⚡ Potencia y Remate"],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setStyle(v)}
                    className={pillBtn(style === v)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                3. Peso y cuidado del brazo
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    ["ligera", "Ligera (< 355 g)"],
                    ["estandar", "Estándar (360–368 g)"],
                    ["pesada", "Firme (> 368 g)"],
                    ["epicondilitis", "🩺 Anti-Epicondilitis"],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setWeightArm(v)}
                    className={pillBtn(weightArm === v)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                  4. Forma de la pala
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(
                    [
                      ["cualquiera", "Cualquiera"],
                      ["redonda", "Redonda"],
                      ["lagrima", "Lágrima"],
                      ["diamante", "Diamante"],
                    ] as const
                  ).map(([v, label]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setShape(v)}
                      className={pillBtn(shape === v)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                  5. Balance
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(
                    [
                      ["automatico", "Auto"],
                      ["bajo", "Bajo"],
                      ["medio", "Medio"],
                      ["alto", "Alto"],
                    ] as const
                  ).map(([v, label]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setBalance(v)}
                      className={pillBtn(balance === v)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                6. Presupuesto orientativo en Amazon
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    ["bajo", "Menos de 90 €/$"],
                    ["medio", "90 – 165 €/$"],
                    ["alto", "Gama Alta (+165 €/$)"],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setBudget(v)}
                    className={pillBtn(budget === v)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Top 3 Matches */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-black uppercase tracking-wider text-[#100d0c]">
                Tu Top 3 Recomendado en Amazon
              </p>
              <span className="text-xs font-semibold text-[#5b504a]">
                Compatibilidad calculada al instante · España y Latinoamérica
              </span>
            </div>

            {ranked.map(({ racket, pct }, i) => {
              const hasActiveReview = publishedSet.has(racket.slug);
              const liveHits =
                region === "ES" && isLive ? liveSearches[racket.queryES] || [] : [];
              const liveItem = liveHits[0] || null;
              const liveImg =
                region === "ES" && isLive && !brokenImages[racket.id]
                  ? liveItem?.image_large_url || liveItem?.image_medium_url || null
                  : null;
              const showLivePrice = Boolean(
                region === "ES" && isLive && liveItem?.price_display
              );

              return (
                <article
                  key={racket.id}
                  className={`qpdp-card rounded-[1.75rem] border p-5 sm:p-6 ${
                    i === 0
                      ? "border-2 border-[#c8101a] bg-white shadow-md"
                      : "border-[#100d0c]/12 bg-white"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    {liveImg && (
                      <a
                        href={liveItem?.detail_page_url || undefined}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-2 sm:mx-0"
                      >
                        <img
                          src={liveImg}
                          alt={racket.name}
                          loading="lazy"
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [racket.id]: true,
                            }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      </a>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-3 py-0.5 text-xs font-black ${
                                i === 0
                                  ? "bg-[#c8101a] text-white"
                                  : "bg-[#100d0c] text-[#ece0d8]"
                              }`}
                            >
                              #{i + 1} · {pct}% Match
                            </span>
                            <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 text-xs font-black text-[#100d0c]">
                              {racket.brand}
                            </span>
                            <span className="rounded-full bg-[#f6efe9] px-2.5 py-0.5 text-[11px] font-black text-[#7a4a00]">
                              {tierLabel(racket.budget)}
                            </span>
                            {showLivePrice && liveItem?.in_stock && (
                              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black text-emerald-900">
                                ✓ En stock
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-2xl font-black tracking-[-0.03em] text-[#100d0c]">
                            {racket.name}
                          </h3>
                          {showLivePrice && (
                            <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                              <span className="text-xl font-black text-[#100d0c]">
                                {liveItem!.price_display}
                              </span>
                              {liveItem!.list_price_display &&
                                liveItem!.list_price_display !==
                                  liveItem!.price_display && (
                                  <span className="text-xs font-semibold text-[#5b504a] line-through">
                                    {liveItem!.list_price_display}
                                  </span>
                                )}
                              {typeof liveItem!.savings_percentage === "number" &&
                                liveItem!.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-black text-white">
                                    -{liveItem!.savings_percentage}%
                                  </span>
                                )}
                            </div>
                          )}
                          {region === "ES" && isLive && liveItem?.is_out_of_stock && (
                            <p className="mt-1.5 text-xs font-black text-amber-800">
                              ⚠ Temporalmente sin stock en Amazon.es
                            </p>
                          )}
                        </div>

                        <AmazonButton
                          queryES={racket.queryES}
                          queryUS={racket.queryUS}
                          asinES={liveItem?.asin}
                          liveHref={
                            region === "ES" && isLive
                              ? liveItem?.detail_page_url
                              : null
                          }
                          compact
                        />
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#3b332f]">
                        {racket.why}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-black text-[#100d0c]">
                    <span className="rounded-full bg-[#f6efe9] px-3 py-1">
                      Forma: {racket.shape}
                    </span>
                    <span className="rounded-full bg-[#f6efe9] px-3 py-1">
                      Balance: {racket.balance}
                    </span>
                    <span className="rounded-full bg-[#f6efe9] px-3 py-1">
                      Peso: {racket.weightLabel}
                    </span>
                    <span className="rounded-full bg-[#f6efe9] px-3 py-1">
                      {racket.faceAndCore}
                    </span>
                    {racket.armFriendly && (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900">
                        ✓ Cuidado de codo
                      </span>
                    )}
                  </div>

                  {hasActiveReview && (
                    <div className="mt-4 border-t border-[#100d0c]/10 pt-3">
                      <Link
                        href={`/${racket.slug}/`}
                        className="text-xs font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                      >
                        Leer análisis técnico completo de {racket.name} →
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}

            {liveFetchedAt && (
              <p className="text-xs text-[#5b504a]">
                Precios y disponibilidad de Amazon.es consultados el{" "}
                {liveFetchedAt}. Los precios y la disponibilidad están sujetos a
                cambios.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
