export const SITE_DOMAIN = "QuePalaDePadel.com";
export const SITE_NAME = "Qué Pala de Pádel";
export const SITE_URL = "https://quepaladepadel.com";
export const SITE_TAGLINE =
  "Recomendador Interactivo de Palas, Comparativas en Amazon y Guías Técnicas de Pádel";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-27";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "palas-potencia-ataque",
    name: "Palas de Potencia, Diamante y Juego Ofensivo",
    shortName: "Palas de Potencia",
    icon: "⚡",
    badge: "Bullpadel Hack · Vertex · Metalbone · Technical Viper · Extreme Pro",
    accent: "#c8101a",
    description:
      "Análisis técnico de palas de pádel en formato diamante y balance alto para jugadores de revés y pegadores: carbono 12K/18K, goma EVA firme y pruebas de remate x3 y víbora.",
    seoTitle: "Palas de Pádel de Potencia y Ataque en Amazon: Comparativas",
    seoDescription:
      "Compara Bullpadel Vertex 04, Hack 04, Adidas Metalbone 3.4, Babolat Technical Viper y Head Extreme Pro por balance, rigidez, carbono y rendimiento aéreo.",
  },
  {
    id: "palas-control-punto-dulce",
    name: "Palas de Control, Precisión y Anti-Epicondilitis",
    shortName: "Palas de Control",
    icon: "🎯",
    badge: "Nox ML10 · Cross It Light · Royal Padel M27 · Counter Viper · StarVie",
    accent: "#0a2a9c",
    description:
      "Guías y análisis de palas redondas de balance bajo con punto dulce ampliado, núcleos suaves EVA Soft y polietileno para dominar el fondo de pista y proteger el codo.",
    seoTitle: "Palas de Pádel de Control, Punto Dulce y Epicondilitis",
    seoDescription:
      "Descubre las mejores palas redondas y anti-vibración en Amazon: Nox ML10 Pro Cup, Royal Padel M27 Poly, Adidas Cross It Light, StarVie Metheora y Head Zephyr UL.",
  },
  {
    id: "palas-polivalentes-calidad-precio",
    name: "Palas Polivalentes, Marcas y Calidad-Precio",
    shortName: "Polivalentes y Marcas",
    icon: "🎾",
    badge: "Nox AT10 18K/12K · Neuron · Speed Pro · Bela Pro · Sub-100 €/$",
    accent: "#7a4a00",
    description:
      "Rankings definitivos por nivel (principiante, intermedio, profesional), comparativas por marca oficial y modelos híbridos en lágrima que equilibran defensa y ataque.",
    seoTitle: "Palas de Pádel Polivalentes, Marcas Líderes y Calidad Precio",
    seoDescription:
      "Analizamos Nox AT10 Genius 18K Alum, Bullpadel Neuron, Head Speed Pro, Wilson Bela Pro, Siux Electra ST3 y las mejores palas calidad precio en Amazon.",
  },
  {
    id: "zapatillas-calzado-padel",
    name: "Zapatillas de Pádel, Suelas Clay y Amortiguación",
    shortName: "Zapatillas Pádel",
    icon: "👟",
    badge: "Asics Gel-Resolution · Jet Premura 2 · Hack Vibram · Motion Pro",
    accent: "#100d0c",
    description:
      "Comparativas de calzado específico para césped artificial con arena o rizado Mondo: estabilidad lateral, agarre Clay/Omni, prevención de fascitis plantar y durabilidad.",
    seoTitle: "Zapatillas de Pádel Hombre y Mujer: Suela Clay, Omni y Análisis",
    seoDescription:
      "Compara Asics Gel-Resolution 9, Solution Speed FF 3, Babolat Jet Premura 2, Bullpadel Vibram, Head Motion Pro, Wilson Hurakn y Nox AT10 Lux en Amazon.",
  },
  {
    id: "pelotas-presurizadores-paleteros",
    name: "Pelotas, Presurizadores, Paleteros y Mochilas",
    shortName: "Pelotas y Paleteros",
    icon: "🎒",
    badge: "Head Pro S+ · Bullpadel Next · Pascal Box · Tuboplus · Thermo",
    accent: "#0a2a9c",
    description:
      "Evaluación de bote y durabilidad de pelotas rápidas y de control, comparativas de presurizadores a PSI real y paleteros con compartimento térmico para cuidar la goma.",
    seoTitle: "Pelotas de Pádel, Presurizadores y Paleteros Térmicos en Amazon",
    seoDescription:
      "Guías de Head Padel Pro S+, Bullpadel Next Pro, Pascal Box 3B, Tuboplus X3, Ball Rescuer y paleteros Bullpadel Vertex, Nox AT10 y Head Pro X.",
  },
  {
    id: "grips-protectores-accesorios",
    name: "Overgrips, Hesacore, Antivibradores y Protectores",
    shortName: "Grips y Protectores",
    icon: "🛡️",
    badge: "Wilson Pro · Tourna · Hesacore · ShockOut · Floky · 4on Spray",
    accent: "#c8101a",
    description:
      "Accesorios clave para personalizar peso, balance y agarre sin sudor: overgrips secos y adherentes, grips antivibración, protectores transparentes y manguitos biomecánicos.",
    seoTitle: "Overgrips, Antivibradores, Hesacore y Protectores de Pala",
    seoDescription:
      "Compara Wilson Pro Overgrip, Head Prime Tour, Tourna Grip, Hesacore Bullpadel, ShockOut Dual Pro, Nox Custom Grip y protectores rugosos en Amazon.",
  },
  {
    id: "tecnica-tactica-reglamento",
    name: "Técnica de Golpes, Táctica de Partido y Reglamento FIP",
    shortName: "Técnica y Táctica",
    icon: "📐",
    badge: "Bandeja · Víbora · Remate x3 · Globo · Limpiaparabrisas · FIP",
    accent: "#7a4a00",
    description:
      "Guías paso a paso sobre biomecánica de golpes, posicionamiento drive vs revés, salidas de pared, reglas oficiales FIP, equivalencia Playtomic y herramientas de entreno.",
    seoTitle: "Técnica de Pádel, Táctica en Pareja y Reglamento Oficial FIP",
    seoDescription:
      "Aprende la bandeja, víbora, globo, chiquita, doble pared, teoría del limpiaparabrisas, táctica de la nevera y el reglamento oficial de pádel FIP.",
  },
  {
    id: "entrenamiento-lesiones-mantenimiento",
    name: "Prevención de Lesiones, Físico y Mantenimiento",
    shortName: "Salud y Mantenimiento",
    icon: "🩺",
    badge: "Epicondilitis · Hombro · Gemelo · Cuidado Térmico · Carbono vs EVA",
    accent: "#100d0c",
    description:
      "Prevención de codo de tenista, manguito rotador y síndrome de la pedrada, preparación física específica para pádel y mantenimiento experto de carbono, rugoso y goma EVA.",
    seoTitle: "Lesiones en el Pádel, Preparación Física y Mantenimiento de Palas",
    seoDescription:
      "Guías sobre epicondilitis, calentamiento de 10 minutos, nutrición para torneos, cuidado de la goma EVA en verano/invierno y reparación de palas.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
