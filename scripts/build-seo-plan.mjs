#!/usr/bin/env node
/**
 * Builds the 340-article zero-cannibalization SEO plan for QuePalaDePadel.com
 * - 180 transactional (16 top-ranking, 16 brand, 34 product-type, 30 vs-comparison, 84 single-product)
 * - 160 informational (Google Trends Spain & Latam padel topics, 0 images)
 * - Exact 20 requiresImage=true transactional articles (all Day-1 indexed, 3-3-4-3-3-2-1-1 across 8 clusters)
 * - Exact 68 Day-1 indexed (20%, 9-9-11-9-8-8-7-7 across 8 clusters) + 272 Vault (80% across 120 days, 68/30d Round-Robin)
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-27";
const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

// Helper: [cluster, subtype, slug, primaryKeyword, title, models[], visualBrief|null, day1Priority]
// day1Priority: 2 = requiresImage (20 total), 1 = Day-1 indexed without image, 0 = vault
const TX_SPECS = [
  // ================= CLUSTER 1: palas-potencia-ataque (24 TX: 3 img, 5 day1 total TX) =================
  ["palas-potencia-ataque", "top-ranking", "mejores-palas-padel-potencia", "mejores palas de padel de potencia", "Mejores Palas de Pádel de Potencia en Amazon: Top Real", ["Bullpadel Hack 04", "Bullpadel Vertex 04", "Adidas Metalbone HRD+", "Babolat Technical Viper", "Head Extreme Pro"], "Two diamond-shaped black woven carbon padel rackets resting on a bright blue panoramic padel court with three optic yellow balls beside the net", 2],
  ["palas-potencia-ataque", "single-product", "bullpadel-vertex-04-analisis", "bullpadel vertex 04 analisis", "Bullpadel Vertex 04: Análisis, Opiniones y Pros/Contras", ["Bullpadel Vertex 04", "Bullpadel Hack 04", "Nox AT10 Genius 18K Alum"], "Close-up editorial photograph of a matte dark 12K carbon diamond padel racket with crimson trim propped against a glass padel court wall", 2],
  ["palas-potencia-ataque", "single-product", "adidas-metalbone-3-4-analisis", "adidas metalbone 3 4 analisis", "Adidas Metalbone 3.4: Análisis Técnico y Opiniones", ["Adidas Metalbone 3.4", "Adidas Metalbone HRD+", "Bullpadel Vertex 04"], "Modern diamond carbon padel racket showing precision bridge weight adjustment screws on a wooden player bench beside an outdoor padel court", 2],
  ["palas-potencia-ataque", "single-product", "bullpadel-hack-04-analisis", "bullpadel hack 04 analisis", "Bullpadel Hack 04: Análisis Completo y Comparativa", ["Bullpadel Hack 04", "Bullpadel Vertex 04", "Head Extreme Pro"], null, 1],
  ["palas-potencia-ataque", "vs-comparison", "bullpadel-vertex-04-vs-hack-04", "bullpadel vertex 04 vs hack 04", "Bullpadel Vertex 04 vs Hack 04: Cuál Comprar en Amazon", ["Bullpadel Vertex 04", "Bullpadel Hack 04"], null, 1],
  ["palas-potencia-ataque", "top-ranking", "mejores-palas-padel-profesionales", "mejores palas de padel profesionales", "Mejores Palas de Pádel Profesionales de Gama Alta", ["Bullpadel Vertex 04", "Nox AT10 18K Alum", "Adidas Metalbone HRD+", "Head Extreme Pro", "Babolat Technical Viper"], null, 0],
  ["palas-potencia-ataque", "product-type", "palas-padel-forma-diamante", "palas de padel forma diamante", "Mejores Palas de Pádel Forma Diamante y Balance Alto", ["Bullpadel Hack 04", "Head Extreme Pro", "Babolat Technical Viper", "Siux Fenix Pro 4"], null, 0],
  ["palas-potencia-ataque", "product-type", "palas-padel-goma-eva-hard-dura", "palas de padel goma eva dura", "Mejores Palas de Pádel de Goma Dura (EVA Hard) y Pegada", ["Babolat Technical Viper", "Adidas Metalbone HRD+", "Bullpadel Hack 04", "Siux Fenix Pro 4"], null, 0],
  ["palas-potencia-ataque", "product-type", "palas-padel-jugadores-reves", "palas de padel para jugadores de reves", "Mejores Palas de Pádel para Jugadores de Revés Ofensivo", ["Bullpadel Vertex 04", "Adidas Metalbone 3.4", "Head Extreme Pro", "Wilson Bela Pro V2.5"], null, 0],
  ["palas-potencia-ataque", "product-type", "palas-padel-tacto-rugoso-3d-arena", "palas de padel con rugoso 3d y arena", "Mejores Palas de Pádel con Rugosidad 3D y Acabado Arena", ["Bullpadel Vertex 04", "Nox AT10 18K Alum", "Babolat Technical Viper", "Siux Electra ST3"], null, 0],
  ["palas-potencia-ataque", "single-product", "bullpadel-vertex-04-comfort-analisis", "bullpadel vertex 04 comfort analisis", "Bullpadel Vertex 04 Comfort: Análisis y Diferencias", ["Bullpadel Vertex 04 Comfort", "Bullpadel Vertex 04", "Nox AT10 18K Alum"], null, 0],
  ["palas-potencia-ataque", "single-product", "bullpadel-hack-04-hybrid-analisis", "bullpadel hack 04 hybrid analisis", "Bullpadel Hack 04 Hybrid: Análisis, Tacto y Opiniones", ["Bullpadel Hack 04 Hybrid", "Bullpadel Hack 04", "Bullpadel Neuron"], null, 0],
  ["palas-potencia-ataque", "single-product", "adidas-metalbone-hrd-analisis", "adidas metalbone hrd plus analisis", "Adidas Metalbone HRD+: Análisis para Pegadores Puros", ["Adidas Metalbone HRD+", "Adidas Metalbone 3.4", "Babolat Technical Viper"], null, 0],
  ["palas-potencia-ataque", "single-product", "head-extreme-pro-arturo-coello-analisis", "head extreme pro analisis", "Head Extreme Pro: Análisis de la Pala de Potencia Head", ["Head Extreme Pro", "Head Extreme Motion", "Bullpadel Hack 04"], null, 0],
  ["palas-potencia-ataque", "single-product", "head-extreme-motion-analisis", "head extreme motion analisis", "Head Extreme Motion: Análisis de Potencia Manejable", ["Head Extreme Motion", "Head Extreme Pro", "Head Speed Motion"], null, 0],
  ["palas-potencia-ataque", "single-product", "babolat-technical-viper-analisis", "babolat technical viper analisis", "Babolat Technical Viper: Análisis, Tacto Seco y Potencia", ["Babolat Technical Viper", "Babolat Technical Veron", "Head Extreme Pro"], null, 0],
  ["palas-potencia-ataque", "single-product", "babolat-technical-veron-analisis", "babolat technical veron analisis", "Babolat Technical Veron: Análisis de Carbon Flex", ["Babolat Technical Veron", "Babolat Technical Viper", "Babolat Technical Vertuo"], null, 0],
  ["palas-potencia-ataque", "single-product", "babolat-technical-vertuo-analisis", "babolat technical vertuo analisis", "Babolat Technical Vertuo: Análisis de Potencia Fácil", ["Babolat Technical Vertuo", "Babolat Technical Veron", "Head Flash Pro"], null, 0],
  ["palas-potencia-ataque", "single-product", "nox-at10-genius-attack-18k-analisis", "nox at10 genius attack 18k analisis", "Nox AT10 Genius Attack 18K: Análisis del Molde Diamante", ["Nox AT10 Genius Attack 18K", "Nox AT10 18K Alum", "Bullpadel Vertex 04"], null, 0],
  ["palas-potencia-ataque", "single-product", "siux-fenix-pro-4-analisis", "siux fenix pro 4 analisis", "Siux Fenix Pro 4: Análisis de Carbono 21K y Remate", ["Siux Fenix Pro 4", "Siux Electra ST3", "Bullpadel Hack 04"], null, 0],
  ["palas-potencia-ataque", "single-product", "drop-shot-canyon-pro-attack-analisis", "drop shot canyon pro attack analisis", "Drop Shot Canyon Pro Attack: Análisis y Rendimiento", ["Drop Shot Canyon Pro Attack", "Drop Shot Explorer Pro", "Bullpadel Vertex 04"], null, 0],
  ["palas-potencia-ataque", "vs-comparison", "adidas-metalbone-3-4-vs-metalbone-hrd", "adidas metalbone 3 4 vs hrd", "Adidas Metalbone 3.4 vs Metalbone HRD+: Comparativa", ["Adidas Metalbone 3.4", "Adidas Metalbone HRD+"], null, 0],
  ["palas-potencia-ataque", "vs-comparison", "head-extreme-pro-vs-babolat-technical-viper", "head extreme pro vs babolat technical viper", "Head Extreme Pro vs Babolat Technical Viper: Duelo Pro", ["Head Extreme Pro", "Babolat Technical Viper"], null, 0],
  ["palas-potencia-ataque", "vs-comparison", "bullpadel-vertex-04-vs-vertex-04-comfort", "bullpadel vertex 04 vs vertex 04 comfort", "Bullpadel Vertex 04 vs Vertex 04 Comfort: Diferencias", ["Bullpadel Vertex 04", "Bullpadel Vertex 04 Comfort"], null, 0],

  // ================= CLUSTER 2: palas-control-punto-dulce (26 TX: 3 img, 5 day1 total TX) =================
  ["palas-control-punto-dulce", "top-ranking", "mejores-palas-padel-control", "mejores palas de padel de control", "Mejores Palas de Pádel de Control y Punto Dulce Amplio", ["Nox ML10 Pro Cup", "Adidas Cross It Light", "Royal Padel M27 Poly", "StarVie Metheora Dual", "Babolat Counter Viper"], "Round-shaped control padel racket with matte carbon weave and bright white overgrip lying cleanly across blue artificial turf beside a padel ball", 2],
  ["palas-control-punto-dulce", "top-ranking", "mejores-palas-padel-epicondilitis-codo", "mejores palas de padel para epicondilitis", "Mejores Palas de Pádel para Epicondilitis y Dolor de Codo", ["Royal Padel M27 Poly", "Royal Padel 790 Whip", "Nox ML10 Pro Cup", "Head Zephyr UL", "Babolat Counter Vertuo"], "Soft-core anti-vibration round padel racket paired with a woven elbow compression sleeve resting on a clean sunlit club wooden bench", 2],
  ["palas-control-punto-dulce", "single-product", "nox-ml10-pro-cup-analisis", "nox ml10 pro cup analisis", "Nox ML10 Pro Cup: Análisis del Clásico de Control Nox", ["Nox ML10 Pro Cup", "Nox Equation Advanced", "Royal Padel M27 Poly"], "Crisp editorial close-up of a classic round white and gold padel racket resting near a padel court glass corner in warm morning daylight", 2],
  ["palas-control-punto-dulce", "top-ranking", "mejores-palas-padel-mujer", "mejores palas de padel para mujer", "Mejores Palas de Pádel para Mujer: Ligeras y Manejables", ["Adidas Cross It Light", "Bullpadel Flow Woman", "Bullpadel Elite Woman", "Head Zephyr UL", "Nox Equation Light"], null, 1],
  ["palas-control-punto-dulce", "single-product", "royal-padel-m27-poly-analisis", "royal padel m27 poly analisis", "Royal Padel M27 Poly: Análisis Anti-Vibraciones Real", ["Royal Padel M27 Poly", "Royal Padel 790 Whip", "Nox ML10 Pro Cup"], null, 1],
  ["palas-control-punto-dulce", "brand", "mejores-palas-royal-padel", "mejores palas royal padel", "Mejores Palas Royal Padel: Gamas de Polietileno y Control", ["Royal Padel M27 Poly", "Royal Padel 790 Whip", "Royal Padel Aniversario"], null, 0],
  ["palas-control-punto-dulce", "brand", "mejores-palas-starvie", "mejores palas starvie", "Mejores Palas StarVie Hechas en España: Comparativa", ["StarVie Metheora Dual", "StarVie Astrum", "StarVie Basalto Pro", "StarVie Titania Kepler"], null, 0],
  ["palas-control-punto-dulce", "product-type", "palas-padel-forma-redonda", "palas de padel forma redonda", "Mejores Palas de Pádel Forma Redonda de Balance Bajo", ["Nox ML10 Pro Cup", "Adidas Metalbone CTRL", "StarVie Metheora Dual", "Bullpadel Ionic Control"], null, 0],
  ["palas-control-punto-dulce", "product-type", "palas-padel-ultraligeras-menos-355g", "palas de padel ultraligeras menos de 355 gramos", "Mejores Palas de Pádel Ultraligeras (Menos de 355 g)", ["Head Zephyr UL", "Adidas Cross It Light", "Babolat Counter Vertuo", "Adidas Drive Light"], null, 0],
  ["palas-control-punto-dulce", "product-type", "palas-padel-goma-eva-soft-blanda", "palas de padel goma eva soft blanda", "Mejores Palas de Pádel de Goma Blanda (EVA Soft)", ["Adidas Drive Light", "Bullpadel Indiga CTR", "Head Zephyr UL", "Babolat Counter Vertuo"], null, 0],
  ["palas-control-punto-dulce", "product-type", "palas-padel-nucleo-polietileno-foam", "palas de padel nucleo polietileno foam", "Mejores Palas de Pádel de Polietileno y FOAM Confort", ["Royal Padel M27 Poly", "Royal Padel 790 Whip", "Head Zephyr UL", "Head Flash Pro"], null, 0],
  ["palas-control-punto-dulce", "product-type", "palas-padel-jugadores-drive-derecha", "palas de padel para jugadores de drive", "Mejores Palas de Pádel para Jugadores de Drive (Derecha)", ["Bullpadel Neuron", "Nox ML10 Pro Cup", "Adidas Metalbone CTRL", "Babolat Counter Viper"], null, 0],
  ["palas-control-punto-dulce", "product-type", "palas-padel-ninos-junior", "palas de padel para ninos junior", "Mejores Palas de Pádel para Niños y Junior por Edad", ["Bullpadel Hack Jr", "Nox AT10 Genius Jr", "Adidas Metalbone Youth", "Head Monster Kids"], null, 0],
  ["palas-control-punto-dulce", "single-product", "adidas-cross-it-light-analisis", "adidas cross it light analisis", "Adidas Cross It Light: Análisis de la Pala de Marta Ortega", ["Adidas Cross It Light", "Bullpadel Flow Woman", "Head Zephyr UL"], null, 0],
  ["palas-control-punto-dulce", "single-product", "adidas-metalbone-ctrl-analisis", "adidas metalbone ctrl analisis", "Adidas Metalbone CTRL: Análisis de Control y Pesos", ["Adidas Metalbone CTRL", "Adidas Metalbone 3.4", "Nox ML10 Pro Cup"], null, 0],
  ["palas-control-punto-dulce", "single-product", "adidas-adipower-multiweight-ctrl-analisis", "adidas adipower multiweight ctrl analisis", "Adidas Adipower Multiweight CTRL: Análisis Completo", ["Adidas Adipower Multiweight CTRL", "Adidas Metalbone CTRL", "StarVie Metheora Dual"], null, 0],
  ["palas-control-punto-dulce", "single-product", "bullpadel-flow-woman-analisis", "bullpadel flow woman analisis", "Bullpadel Flow Woman: Análisis de Potencia Ligera", ["Bullpadel Flow Woman", "Bullpadel Elite Woman", "Adidas Cross It Light"], null, 0],
  ["palas-control-punto-dulce", "single-product", "bullpadel-elite-woman-analisis", "bullpadel elite woman analisis", "Bullpadel Elite Woman: Análisis de Gemma Triay", ["Bullpadel Elite Woman", "Bullpadel Flow Woman", "Head Speed Motion"], null, 0],
  ["palas-control-punto-dulce", "single-product", "babolat-counter-viper-analisis", "babolat counter viper analisis", "Babolat Counter Viper: Análisis de Contraataque Pro", ["Babolat Counter Viper", "Babolat Counter Veron", "Nox ML10 Pro Cup"], null, 0],
  ["palas-control-punto-dulce", "single-product", "babolat-counter-vertuo-analisis", "babolat counter vertuo analisis", "Babolat Counter Vertuo: Análisis Ligero y Tolerante", ["Babolat Counter Vertuo", "Babolat Counter Veron", "Nox Equation Advanced"], null, 0],
  ["palas-control-punto-dulce", "single-product", "head-zephyr-ul-analisis", "head zephyr ul analisis", "Head Zephyr UL: Análisis de sus 340 g y Comfort Foam", ["Head Zephyr UL", "Adidas Cross It Light", "Bullpadel Flow Woman"], null, 0],
  ["palas-control-punto-dulce", "single-product", "royal-padel-790-whip-polietileno-analisis", "royal padel 790 whip polietileno analisis", "Royal Padel 790 Whip Polietileno: Análisis y Opiniones", ["Royal Padel 790 Whip", "Royal Padel M27 Poly", "Nox ML10 Pro Cup"], null, 0],
  ["palas-control-punto-dulce", "single-product", "starvie-metheora-dual-analisis", "starvie metheora dual analisis", "StarVie Metheora Dual: Análisis de Doble Densidad", ["StarVie Metheora Dual", "StarVie Astrum", "Nox ML10 Pro Cup"], null, 0],
  ["palas-control-punto-dulce", "single-product", "starvie-astrum-analisis", "starvie astrum analisis", "StarVie Astrum: Análisis de Fibra Carbono Colors 3K", ["StarVie Astrum", "StarVie Metheora Dual", "Adidas Cross It Light"], null, 0],
  ["palas-control-punto-dulce", "vs-comparison", "royal-padel-m27-poly-vs-nox-ml10-pro-cup", "royal padel m27 vs nox ml10 pro cup", "Royal Padel M27 Poly vs Nox ML10 Pro Cup: Duelo Codo", ["Royal Padel M27 Poly", "Nox ML10 Pro Cup"], null, 0],
  ["palas-control-punto-dulce", "vs-comparison", "adidas-cross-it-light-vs-bullpadel-flow-woman", "adidas cross it light vs bullpadel flow woman", "Adidas Cross It Light vs Bullpadel Flow Woman: Comparativa", ["Adidas Cross It Light", "Bullpadel Flow Woman"], null, 0],

  // ================= CLUSTER 3: palas-polivalentes-calidad-precio (38 TX: 4 img, 8 day1 total TX) =================
  ["palas-polivalentes-calidad-precio", "top-ranking", "mejores-palas-padel-calidad-precio", "mejores palas de padel calidad precio", "Mejores Palas de Pádel Calidad Precio en Amazon", ["Nox Equation Advanced", "Head Flash Pro", "Bullpadel Ionic Control", "Nox ML10 Pro Cup", "Babolat Counter Vertuo"], "Three contrasting padel rackets in round, teardrop and diamond silhouettes arranged neatly on a sunlit artificial turf padel court", 2],
  ["palas-polivalentes-calidad-precio", "top-ranking", "mejores-palas-padel-principiantes", "mejores palas de padel para principiantes", "Mejores Palas de Pádel para Principiantes e Iniciación", ["Head Flash Pro", "Bullpadel Indiga CTR", "Adidas Drive Light", "Nox X-One", "Adidas RX Series"], "Beginner-friendly lightweight padel racket and three fresh yellow balls resting on a green synthetic padel court beside the service line", 2],
  ["palas-polivalentes-calidad-precio", "single-product", "nox-at10-luxury-genius-18k-alum-analisis", "nox at10 luxury genius 18k alum analisis", "Nox AT10 Luxury Genius 18K Alum: Análisis Completo", ["Nox AT10 Luxury Genius 18K Alum", "Nox AT10 Luxury Genius 12K", "Bullpadel Vertex 04"], "Close-up editorial photograph of a silver-black aluminized 18K carbon teardrop padel racket resting diagonally against a padel net post", 2],
  ["palas-polivalentes-calidad-precio", "top-ranking", "mejores-palas-padel-polivalentes", "mejores palas de padel polivalentes", "Mejores Palas de Pádel Polivalentes (Lágrima e Híbridas)", ["Nox AT10 18K Alum", "Bullpadel Neuron", "Head Speed Pro", "Siux Electra ST3", "Wilson Bela Pro V2.5"], "Teardrop hybrid carbon padel racket photographed from a low turf angle on a modern indoor blue padel arena court", 2],
  ["palas-polivalentes-calidad-precio", "top-ranking", "mejores-palas-padel-nivel-intermedio", "mejores palas de padel nivel intermedio", "Mejores Palas de Pádel Nivel Intermedio para Subir Nivel", ["Nox Equation Advanced", "Bullpadel Ionic Control", "Babolat Air Veron", "Head Speed Motion", "Nox ML10 Pro Cup"], null, 1],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-bullpadel", "mejores palas bullpadel", "Mejores Palas Bullpadel: Comparativa de Todas sus Gamas", ["Bullpadel Vertex 04", "Bullpadel Hack 04", "Bullpadel Neuron", "Bullpadel Ionic Control", "Bullpadel Indiga CTR"], null, 1],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-nox", "mejores palas nox", "Mejores Palas Nox: AT10, ML10 y Equation Comparadas", ["Nox AT10 18K Alum", "Nox AT10 12K", "Nox ML10 Pro Cup", "Nox Equation Advanced", "Nox X-One"], null, 1],
  ["palas-polivalentes-calidad-precio", "vs-comparison", "nox-at10-18k-alum-vs-12k", "nox at10 18k alum vs 12k", "Nox AT10 18K Alum vs AT10 12K: Diferencias Reales", ["Nox AT10 Luxury Genius 18K Alum", "Nox AT10 Luxury Genius 12K"], null, 1],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-adidas", "mejores palas adidas padel", "Mejores Palas Adidas de Pádel: Metalbone, Cross It y RX", ["Adidas Metalbone 3.4", "Adidas Metalbone CTRL", "Adidas Cross It Light", "Adidas RX Series", "Adidas Drive Light"], null, 0],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-head", "mejores palas head padel", "Mejores Palas Head de Pádel: Extreme, Speed, Zephyr y Flash", ["Head Extreme Pro", "Head Speed Pro", "Head Speed Motion", "Head Zephyr UL", "Head Flash Pro"], null, 0],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-babolat", "mejores palas babolat padel", "Mejores Palas Babolat: Viper, Veron y Vertuo Explicadas", ["Babolat Technical Viper", "Babolat Air Viper", "Babolat Counter Viper", "Babolat Air Veron", "Babolat Counter Vertuo"], null, 0],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-wilson", "mejores palas wilson padel", "Mejores Palas Wilson de Pádel: Bela, Blade y Pro Staff", ["Wilson Bela Pro V2.5", "Wilson Bela LT V2.5", "Wilson Blade Pro V2", "Wilson Carbon Force Pro"], null, 0],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-siux", "mejores palas siux", "Mejores Palas Siux: Electra Stupa, Fenix y Diablo Pro", ["Siux Electra ST3", "Siux Fenix Pro 4", "Siux Diablo Revolution Pro 3", "Siux Trilogy Control Pro 4"], null, 0],
  ["palas-polivalentes-calidad-precio", "brand", "mejores-palas-drop-shot", "mejores palas drop shot", "Mejores Palas Drop Shot: Canyon Pro, Conqueror y Explorer", ["Drop Shot Canyon Pro Attack", "Drop Shot Explorer Pro", "Drop Shot Conqueror"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "palas-padel-forma-lagrima-hibrida", "palas de padel forma lagrima", "Mejores Palas de Pádel Forma Lágrima e Híbridas", ["Nox AT10 18K Alum", "Bullpadel Neuron", "Head Speed Pro", "Wilson Bela Pro V2.5"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "palas-padel-carbono-18k-12k", "palas de padel carbono 18k y 12k", "Mejores Palas de Pádel de Carbono 18K y 12K en Amazon", ["Nox AT10 18K Alum", "Bullpadel Vertex 04", "Babolat Technical Viper", "Bullpadel Hack 04"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "palas-padel-carbono-3k", "palas de padel carbono 3k", "Mejores Palas de Pádel de Carbono 3K (Tacto Intermedio)", ["Bullpadel Neuron", "Royal Padel M27 Poly", "StarVie Astrum", "Nox VK10 Quantum 3K"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "palas-padel-fibra-de-vidrio", "palas de padel fibra de vidrio", "Mejores Palas de Pádel de Fibra de Vidrio Elástica", ["Head Flash Pro", "Nox ML10 Pro Cup", "Nox Equation Advanced", "Adidas Drive Light"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "palas-padel-baratas-menos-80-euros", "palas de padel baratas menos de 80 euros", "Mejores Palas de Pádel Buenas y Baratas (< 80 €/$)", ["Head Flash Pro", "Bullpadel Indiga CTR", "Adidas Drive Light", "Nox X-One"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "mejores-palas-padel-menos-100-euros", "mejores palas de padel por menos de 100 euros", "Mejores Palas de Pádel por Menos de 100 €/$ en Amazon", ["Nox Equation Advanced", "Adidas RX Series", "Head Flash Pro", "Babolat Counter Vertuo"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "mejores-palas-padel-entre-100-150-euros", "mejores palas de padel entre 100 y 150 euros", "Mejores Palas de Pádel Entre 100 y 150 €/$ (Gama Media)", ["Nox ML10 Pro Cup", "Bullpadel Ionic Control", "Bullpadel Flow Woman", "Babolat Air Veron"], null, 0],
  ["palas-polivalentes-calidad-precio", "product-type", "mejores-palas-padel-entre-150-220-euros", "mejores palas de padel entre 150 y 220 euros", "Mejores Palas de Pádel de 150 a 220 €/$ (Gama Alta)", ["Head Speed Pro", "Siux Electra ST3", "Bullpadel Neuron", "Bullpadel Vertex 04"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "nox-at10-luxury-genius-12k-analisis", "nox at10 luxury genius 12k analisis", "Nox AT10 Luxury Genius 12K: Análisis de Tacto Firme", ["Nox AT10 Luxury Genius 12K", "Nox AT10 18K Alum", "Bullpadel Neuron"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "nox-equation-advanced-analisis", "nox equation advanced analisis", "Nox Equation Advanced: Análisis Calidad Precio Intermedio", ["Nox Equation Advanced", "Nox ML10 Pro Cup", "Bullpadel Ionic Control"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "nox-x-one-analisis", "nox x one analisis", "Nox X-One: Análisis de la Pala Económica más Fiable", ["Nox X-One", "Head Flash Pro", "Bullpadel Indiga CTR"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "bullpadel-neuron-analisis", "bullpadel neuron analisis", "Bullpadel Neuron: Análisis de la Pala de Fede Chingotto", ["Bullpadel Neuron", "Nox AT10 18K Alum", "Head Speed Pro"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "bullpadel-ionic-control-analisis", "bullpadel ionic control analisis", "Bullpadel Ionic Control: Análisis con Caras Glaphite", ["Bullpadel Ionic Control", "Bullpadel Ionic Power", "Nox Equation Advanced"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "bullpadel-indiga-ctr-analisis", "bullpadel indiga ctr analisis", "Bullpadel Indiga CTR: Análisis para Empezar en Pádel", ["Bullpadel Indiga CTR", "Adidas Drive Light", "Head Flash Pro"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "head-flash-pro-analisis", "head flash pro analisis", "Head Flash Pro: Análisis del Superventas de Amazon", ["Head Flash Pro", "Bullpadel Indiga CTR", "Nox X-One"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "head-speed-pro-analisis", "head speed pro analisis", "Head Speed Pro: Análisis de Auxetic y Power Foam", ["Head Speed Pro", "Head Speed Motion", "Nox AT10 18K Alum"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "head-speed-motion-analisis", "head speed motion analisis", "Head Speed Motion: Análisis de la Pala de Ari Sánchez", ["Head Speed Motion", "Head Speed Pro", "Bullpadel Elite Woman"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "adidas-rx-series-analisis", "adidas rx series analisis", "Adidas RX Series: Análisis para Principiante e Intermedio", ["Adidas RX Series", "Adidas Drive Light", "Nox Equation Advanced"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "adidas-drive-light-analisis", "adidas drive light analisis", "Adidas Drive Light: Análisis de Iniciación Ultraligera", ["Adidas Drive Light", "Bullpadel Indiga CTR", "Head Flash Pro"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "babolat-air-viper-analisis", "babolat air viper analisis", "Babolat Air Viper: Análisis de Velocidad Aérea Ligera", ["Babolat Air Viper", "Babolat Air Veron", "Babolat Technical Viper"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "babolat-air-veron-analisis", "babolat air veron analisis", "Babolat Air Veron: Análisis Equilibrado y Manejable", ["Babolat Air Veron", "Babolat Air Viper", "Babolat Air Vertuo"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "wilson-bela-pro-v2-5-analisis", "wilson bela pro v2 5 analisis", "Wilson Bela Pro V2.5: Análisis de la Pala de Belasteguín", ["Wilson Bela Pro V2.5", "Wilson Bela LT V2.5", "Bullpadel Hack 04"], null, 0],
  ["palas-polivalentes-calidad-precio", "single-product", "siux-electra-st3-stupa-pro-analisis", "siux electra st3 stupa pro analisis", "Siux Electra ST3 Stupa Pro: Análisis de Carbono 15K", ["Siux Electra ST3 Stupa Pro", "Nox AT10 18K Alum", "Bullpadel Neuron"], null, 0],
  ["palas-polivalentes-calidad-precio", "vs-comparison", "bullpadel-vertex-04-vs-nox-at10-18k-alum", "bullpadel vertex 04 vs nox at10 18k alum", "Bullpadel Vertex 04 vs Nox AT10 18K Alum: Gran Duelo", ["Bullpadel Vertex 04", "Nox AT10 Luxury Genius 18K Alum"], null, 0],

  // ================= CLUSTER 4: zapatillas-calzado-padel (28 TX: 3 img, 5 day1 total TX) =================
  ["zapatillas-calzado-padel", "top-ranking", "mejores-zapatillas-padel-hombre-mujer", "mejores zapatillas de padel", "Mejores Zapatillas de Pádel Hombre y Mujer en Amazon", ["Asics Gel-Resolution 9 Padel", "Babolat Jet Premura 2", "Bullpadel Hack Vibram", "Head Motion Pro Padel", "Asics Gel-Challenger 14"], "Pair of modern breathable padel court shoes with deep herringbone clay soles resting on blue artificial turf dusted with white silica sand", 2],
  ["zapatillas-calzado-padel", "single-product", "asics-gel-resolution-9-padel-analisis", "asics gel resolution 9 padel analisis", "Asics Gel-Resolution 9 Padel: Análisis de Estabilidad", ["Asics Gel-Resolution 9 Padel", "Asics Solution Speed FF 3 Padel", "Asics Gel-Challenger 14"], "Low turf-level close-up of athletic stability padel shoes with reinforced lateral support standing near a padel court glass corner", 2],
  ["zapatillas-calzado-padel", "single-product", "babolat-jet-premura-2-analisis", "babolat jet premura 2 analisis", "Babolat Jet Premura 2: Análisis de Suela Michelin", ["Babolat Jet Premura 2", "Asics Solution Speed FF 3 Padel", "Head Motion Pro Padel"], "Editorial photograph of ultra-light ventilated mesh padel shoes showing specialized flex-grooved court sole on a wooden club bench", 2],
  ["zapatillas-calzado-padel", "brand", "mejores-zapatillas-asics-padel", "mejores zapatillas asics de padel", "Mejores Zapatillas Asics de Pádel: Resolution, Speed y Challenger", ["Asics Gel-Resolution 9 Padel", "Asics Solution Speed FF 3 Padel", "Asics Gel-Challenger 14", "Asics Gel-Dedicate 8"], null, 1],
  ["zapatillas-calzado-padel", "vs-comparison", "asics-gel-resolution-9-vs-solution-speed-ff-3", "asics gel resolution 9 vs solution speed ff 3", "Asics Gel-Resolution 9 vs Solution Speed FF 3 Pádel", ["Asics Gel-Resolution 9 Padel", "Asics Solution Speed FF 3 Padel"], null, 1],
  ["zapatillas-calzado-padel", "brand", "mejores-zapatillas-babolat-padel", "mejores zapatillas babolat padel", "Mejores Zapatillas Babolat de Pádel: Jet Premura y Movea", ["Babolat Jet Premura 2", "Babolat Movea", "Babolat Jet Ritma Women"], null, 0],
  ["zapatillas-calzado-padel", "brand", "mejores-zapatillas-bullpadel-vibram", "mejores zapatillas bullpadel vibram", "Mejores Zapatillas Bullpadel con Suela Vibram: Comparativa", ["Bullpadel Hack Vibram", "Bullpadel Vertex Vibram", "Bullpadel Flow Hybrid Fly"], null, 0],
  ["zapatillas-calzado-padel", "brand", "mejores-zapatillas-joma-munich-padel", "mejores zapatillas joma y munich padel", "Mejores Zapatillas Joma y Munich de Pádel Calidad Precio", ["Joma Slam Men", "Joma Open Men", "Munich Padx", "Munich Atomik"], null, 0],
  ["zapatillas-calzado-padel", "product-type", "zapatillas-padel-suela-clay-espiga", "zapatillas de padel suela clay espiga", "Mejores Zapatillas de Pádel Suela Clay (Espiga Pura)", ["Asics Gel-Resolution 9 Padel", "Asics Gel-Challenger 14", "Head Revolt Pro 4.5 Clay", "Joma Slam Men"], null, 0],
  ["zapatillas-calzado-padel", "product-type", "zapatillas-padel-suela-omni-new-padel", "zapatillas de padel suela omni y new padel", "Mejores Zapatillas Suela New Padel y Omni para Pistas Mondo", ["Babolat Jet Premura 2", "Head Motion Pro Padel", "Bullpadel Hack Vibram", "Wilson Hurakn Pro"], null, 0],
  ["zapatillas-calzado-padel", "product-type", "zapatillas-padel-mujer-ligeras", "zapatillas de padel para mujer", "Mejores Zapatillas de Pádel para Mujer: Ligeras y Estables", ["Babolat Jet Ritma Women", "Asics Solution Speed FF 3 Women", "Bullpadel Flow Hybrid Fly", "Head Motion Pro Women"], null, 0],
  ["zapatillas-calzado-padel", "product-type", "zapatillas-padel-fascitis-plantar-rodillas", "zapatillas de padel para fascitis plantar y rodillas", "Mejores Zapatillas de Pádel para Fascitis Plantar y Rodillas", ["Nox AT10 Lux", "Asics Gel-Resolution 9 Padel", "Bullpadel Hack Vibram", "Mizuno Wave Enforce Tour"], null, 0],
  ["zapatillas-calzado-padel", "product-type", "zapatillas-padel-horma-ancha", "zapatillas de padel horma ancha", "Mejores Zapatillas de Pádel de Horma Ancha y Confort", ["Babolat Movea", "Joma Slam Men", "Wilson Hurakn Pro", "Head Motion Pro Padel"], null, 0],
  ["zapatillas-calzado-padel", "product-type", "zapatillas-padel-baratas-menos-70-euros", "zapatillas de padel baratas menos de 70 euros", "Mejores Zapatillas de Pádel Baratas (< 70 €/$) en Amazon", ["Asics Gel-Dedicate 8 Padel", "Joma Open Men", "Munich Atomik", "Adidas Courtjam Control 3"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "asics-solution-speed-ff-3-padel-analisis", "asics solution speed ff 3 padel analisis", "Asics Solution Speed FF 3 Padel: Análisis de Velocidad", ["Asics Solution Speed FF 3 Padel", "Babolat Jet Premura 2", "Asics Gel-Resolution 9 Padel"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "asics-gel-challenger-14-padel-analisis", "asics gel challenger 14 padel analisis", "Asics Gel-Challenger 14 Padel: Análisis Calidad Precio", ["Asics Gel-Challenger 14 Padel", "Asics Gel-Resolution 9 Padel", "Asics Gel-Dedicate 8 Padel"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "asics-gel-dedicate-8-padel-analisis", "asics gel dedicate 8 padel analisis", "Asics Gel-Dedicate 8 Padel: Análisis para Iniciación", ["Asics Gel-Dedicate 8 Padel", "Asics Gel-Challenger 14 Padel", "Joma Open Men"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "babolat-movea-padel-analisis", "babolat movea padel analisis", "Babolat Movea: Análisis de Sujeción y Durabilidad", ["Babolat Movea", "Babolat Jet Premura 2", "Asics Gel-Challenger 14 Padel"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "bullpadel-hack-vibram-analisis", "bullpadel hack vibram analisis", "Bullpadel Hack Vibram: Análisis de Agarre y Amortiguación", ["Bullpadel Hack Vibram", "Bullpadel Vertex Vibram", "Head Motion Pro Padel"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "bullpadel-vertex-vibram-analisis", "bullpadel vertex vibram analisis", "Bullpadel Vertex Vibram: Análisis de Ligereza en Pista", ["Bullpadel Vertex Vibram", "Bullpadel Hack Vibram", "Babolat Jet Premura 2"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "head-motion-pro-padel-analisis", "head motion pro padel analisis", "Head Motion Pro Padel: Análisis de Giro 360 Grados", ["Head Motion Pro Padel", "Babolat Jet Premura 2", "Bullpadel Hack Vibram"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "wilson-hurakn-pro-analisis", "wilson hurakn pro analisis", "Wilson Hurakn Pro: Análisis de Suela Rotacional", ["Wilson Hurakn Pro", "Head Motion Pro Padel", "Babolat Jet Premura 2"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "nox-at10-lux-zapatillas-analisis", "nox at10 lux zapatillas analisis", "Nox AT10 Lux: Análisis del Calzado Avalado Podológicamente", ["Nox AT10 Lux", "Asics Gel-Resolution 9 Padel", "Bullpadel Hack Vibram"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "joma-slam-men-padel-analisis", "joma slam men padel analisis", "Joma Slam Men Pádel: Análisis de su Relación Calidad Precio", ["Joma Slam Men", "Asics Gel-Challenger 14 Padel", "Munich Padx"], null, 0],
  ["zapatillas-calzado-padel", "single-product", "adidas-crazyquick-boost-padel-analisis", "adidas crazyquick boost padel analisis", "Adidas Crazyquick Boost Padel: Análisis de Reactividad", ["Adidas Crazyquick Boost Padel", "Asics Solution Speed FF 3 Padel", "Babolat Jet Premura 2"], null, 0],
  ["zapatillas-calzado-padel", "vs-comparison", "asics-gel-resolution-9-vs-gel-challenger-14", "asics gel resolution 9 vs gel challenger 14", "Asics Gel-Resolution 9 vs Gel-Challenger 14: Diferencias", ["Asics Gel-Resolution 9 Padel", "Asics Gel-Challenger 14 Padel"], null, 0],
  ["zapatillas-calzado-padel", "vs-comparison", "babolat-jet-premura-2-vs-asics-solution-speed-ff-3", "babolat jet premura 2 vs asics solution speed ff 3", "Babolat Jet Premura 2 vs Asics Solution Speed FF 3", ["Babolat Jet Premura 2", "Asics Solution Speed FF 3 Padel"], null, 0],
  ["zapatillas-calzado-padel", "vs-comparison", "bullpadel-hack-vibram-vs-head-motion-pro", "bullpadel hack vibram vs head motion pro", "Bullpadel Hack Vibram vs Head Motion Pro: Comparativa", ["Bullpadel Hack Vibram", "Head Motion Pro Padel"], null, 0],

  // ================= CLUSTER 5: pelotas-presurizadores-paleteros (26 TX: 3 img, 5 day1 total TX) =================
  ["pelotas-presurizadores-paleteros", "top-ranking", "mejores-pelotas-padel-durabilidad-bote", "mejores pelotas de padel", "Mejores Pelotas de Pádel por Durabilidad y Bote en Amazon", ["Head Padel Pro S+", "Head Padel Pro", "Bullpadel Next Pro", "Nox Pro Titanium", "Wilson Premier Padel"], "Fresh optic yellow pressurized padel balls spilling cleanly from a clear cylindrical tube onto sunlit blue padel court turf", 2],
  ["pelotas-presurizadores-paleteros", "top-ranking", "mejores-presurizadores-pelotas-padel", "mejores presurizadores de pelotas de padel", "Mejores Presurizadores de Pelotas de Pádel: Comparativa", ["Pascal Box 3B", "Pascal Box 4B", "Tuboplus X3", "Ball Rescuer"], "Clear cylindrical padel ball pressurizer chamber with compact hand air pump and three yellow padel balls arranged on a modern club bench", 2],
  ["pelotas-presurizadores-paleteros", "top-ranking", "mejores-paleteros-mochilas-padel", "mejores paleteros y mochilas de padel", "Mejores Paleteros y Mochilas de Pádel con Bolsillo Thermo", ["Bullpadel Vertex BPP", "Bullpadel Hack BPP", "Nox AT10 Competition XL", "Head Pro X Padel Bag", "Adidas Multigame"], "Structured matte black thermo padel racket bag with carbon racket handles visible inside resting beside a glass court entrance", 2],
  ["pelotas-presurizadores-paleteros", "single-product", "pascal-box-3b-presurizador-analisis", "pascal box 3b analisis", "Pascal Box 3B: Análisis del Presurizador con Manómetro", ["Pascal Box 3B", "Tuboplus X3", "Ball Rescuer"], null, 1],
  ["palas-polivalentes-calidad-precio", "vs-comparison", "head-flash-pro-vs-bullpadel-indiga-ctr", "head flash pro vs bullpadel indiga ctr", "Head Flash Pro vs Bullpadel Indiga CTR: Mejor Iniciación", ["Head Flash Pro", "Bullpadel Indiga CTR"], null, 0], // wait: keep cluster counts exact! Move to Cluster 5 below!
].filter(Boolean);

// Re-declare clean exact arrays per cluster to guarantee exact counts:
// C1=24, C2=26, C3=38, C4=28, C5=26, C6=24, C7=6, C8=8 => TOTAL TX = 180
TX_SPECS.pop(); // remove misplaced temp item

// Complete Cluster 5 (26 TX total: already has 4, add 22)
TX_SPECS.push(
  ["pelotas-presurizadores-paleteros", "vs-comparison", "head-padel-pro-vs-head-padel-pro-s", "head padel pro vs head padel pro s", "Head Padel Pro vs Head Padel Pro S+: Cuál Elegir", ["Head Padel Pro", "Head Padel Pro S+"], null, 1],
  ["pelotas-presurizadores-paleteros", "brand", "mejores-paleteros-bullpadel", "mejores paleteros bullpadel", "Mejores Paleteros Bullpadel: Vertex, Hack, Avant y Tour", ["Bullpadel Vertex BPP", "Bullpadel Hack BPP", "Bullpadel Avant", "Bullpadel Tour"], null, 0],
  ["pelotas-presurizadores-paleteros", "brand", "mejores-mochilas-paleteros-head", "mejores mochilas y paleteros head padel", "Mejores Mochilas y Paleteros Head de Pádel en Amazon", ["Head Pro X Padel Bag L", "Head Core Padel Combi", "Head Tour Backpack", "Head Base Padel Bag"], null, 0],
  ["pelotas-presurizadores-paleteros", "product-type", "cajones-24-botes-pelotas-padel", "cajon pelotas padel 24 botes", "Mejores Cajones de 24 Botes de Pelotas de Pádel Ahorro", ["Head Padel Pro S+ Cajón", "Bullpadel Next Pro Cajón", "Nox Pro Titanium Cajón", "Babolat Court Cajón"], null, 0],
  ["pelotas-presurizadores-paleteros", "product-type", "pelotas-padel-rapidas-humedad-frio", "pelotas de padel rapidas para invierno y humedad", "Mejores Pelotas de Pádel Rápidas para Frío y Nivel del Mar", ["Head Padel Pro S+", "Wilson X3 Speed", "Bullpadel Next Pro", "Adidas Speed RX"], null, 0],
  ["pelotas-presurizadores-paleteros", "product-type", "pelotas-padel-lentas-control-altitud", "pelotas de padel lentas control verano altitud", "Mejores Pelotas de Pádel de Control para Verano y Altitud", ["Head Padel Pro", "Bullpadel Premium Pro", "Babolat Court Padel", "Wilson Premier Padel"], null, 0],
  ["pelotas-presurizadores-paleteros", "product-type", "paleteros-padel-grandes-termo-thermo", "paleteros de padel grandes termicos", "Mejores Paleteros Grandes con Compartimento Térmico Thermo", ["Bullpadel Vertex BPP", "Nox AT10 Competition XL", "Adidas Multigame", "Head Pro X Padel Bag L"], null, 0],
  ["pelotas-presurizadores-paleteros", "product-type", "mochilas-padel-compactas-portatil-zapatillero", "mochilas de padel con zapatillero y portatil", "Mejores Mochilas de Pádel con Zapatillero y Portátil", ["Head Tour Backpack", "Bullpadel Vertex Backpack", "Nox AT10 Street Backpack", "Babolat Court Lite Backpack"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "head-padel-pro-s-pelotas-analisis", "head padel pro s analisis", "Head Padel Pro S+: Análisis de Velocidad y Duración", ["Head Padel Pro S+", "Head Padel Pro", "Bullpadel Next Pro"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "bullpadel-next-pro-pelotas-analisis", "bullpadel next pro pelotas analisis", "Bullpadel Next Pro: Análisis de la Pelota Oficial FIP", ["Bullpadel Next Pro", "Head Padel Pro S+", "Wilson Premier Padel"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "wilson-premier-padel-pelotas-analisis", "wilson premier padel pelotas analisis", "Wilson Premier Padel Speed: Análisis de Bote y Fieltro", ["Wilson Premier Padel Speed", "Head Padel Pro S+", "Bullpadel Next Pro"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "tuboplus-x3-presurizador-analisis", "tuboplus x3 analisis", "Tuboplus X3: Análisis del Ahorrador de Presión sin Bomba", ["Tuboplus X3", "Pascal Box 3B", "Ball Rescuer"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "ball-rescuer-presurizador-analisis", "ball rescuer presurizador analisis", "Ball Rescuer: Análisis del Presurizador Adaptable a Botes", ["Ball Rescuer", "Pascal Box 3B", "Tuboplus X3"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "paletero-bullpadel-vertex-bpp-analisis", "paletero bullpadel vertex analisis", "Paletero Bullpadel Vertex BPP: Análisis de Capacidad Thermo", ["Bullpadel Vertex BPP", "Bullpadel Hack BPP", "Nox AT10 Competition XL"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "paletero-bullpadel-hack-bpp-analisis", "paletero bullpadel hack analisis", "Paletero Bullpadel Hack BPP: Análisis de Carcasa Semirrígida", ["Bullpadel Hack BPP", "Bullpadel Vertex BPP", "Head Pro X Padel Bag L"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "paletero-nox-at10-competition-xl-analisis", "paletero nox at10 competition xl analisis", "Paletero Nox AT10 Competition XL: Análisis de Espacio Real", ["Nox AT10 Competition XL", "Bullpadel Vertex BPP", "Adidas Multigame"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "paletero-adidas-multigame-analisis", "paletero adidas multigame analisis", "Paletero Adidas Multigame: Análisis de Bolsillos Térmicos", ["Adidas Multigame", "Bullpadel Vertex BPP", "Nox AT10 Competition XL"], null, 0],
  ["pelotas-presurizadores-paleteros", "single-product", "mochila-head-tour-backpack-padel-analisis", "mochila head tour backpack padel analisis", "Mochila Head Tour Backpack: Análisis para Club y Oficina", ["Head Tour Backpack", "Bullpadel Vertex Backpack", "Babolat Court Lite Backpack"], null, 0],
  ["pelotas-presurizadores-paleteros", "vs-comparison", "pascal-box-3b-vs-tuboplus-x3-vs-ball-rescuer", "pascal box vs tuboplus vs ball rescuer", "Pascal Box 3B vs Tuboplus X3 vs Ball Rescuer: Comparativa", ["Pascal Box 3B", "Tuboplus X3", "Ball Rescuer"], null, 0],
  ["pelotas-presurizadores-paleteros", "vs-comparison", "head-padel-pro-s-vs-bullpadel-next-pro", "head padel pro s vs bullpadel next pro", "Head Padel Pro S+ vs Bullpadel Next Pro: Qué Bote Dura Más", ["Head Padel Pro S+", "Bullpadel Next Pro"], null, 0],
  ["pelotas-presurizadores-paleteros", "vs-comparison", "paletero-vs-mochila-padel-cual-comprar", "paletero vs mochila de padel cual comprar", "Paletero vs Mochila de Pádel: Comparativa y Cuál Comprar", ["Bullpadel Vertex BPP", "Head Tour Backpack", "Nox AT10 Competition XL"], null, 0],
  ["pelotas-presurizadores-paleteros", "vs-comparison", "paletero-bullpadel-vertex-vs-hack", "paletero bullpadel vertex vs hack", "Paletero Bullpadel Vertex vs Hack: Diferencias Reales", ["Bullpadel Vertex BPP", "Bullpadel Hack BPP"], null, 0],

  // ================= CLUSTER 6: grips-protectores-accesorios (24 TX: 2 img, 4 day1 total TX) =================
  ["grips-protectores-accesorios", "top-ranking", "mejores-overgrips-padel-sudor-adherencia", "mejores overgrips de padel", "Mejores Overgrips de Pádel para Sudor y Agarre en Amazon", ["Wilson Pro Overgrip", "Head Prime Tour", "Tourna Grip Original XL", "Babolat VS Original", "Head Xtreme Soft"], "Fresh rolls of crisp white and sky-blue perforated padel overgrips arranged beside a carbon racket handle on dark slate and court turf", 2],
  ["grips-protectores-accesorios", "top-ranking", "mejores-protectores-antivibradores-pala-padel", "mejores protectores y antivibradores padel", "Mejores Protectores, Grips Antivibración y Hesacore", ["Hesacore Tour Grip Bullpadel", "ShockOut Dual Pro Grip", "Nox Custom Grip", "Protector Rugoso Transparente Bullpadel"], "Close-up of a honeycomb ergonomic padel grip sleeve, tiny cylindrical shock dampeners and clear textured frame protector beside a carbon racket", 2],
  ["grips-protectores-accesorios", "single-product", "hesacore-tour-grip-bullpadel-analisis", "hesacore tour grip bullpadel analisis", "Hesacore Tour Grip Bullpadel: Análisis y Beneficios Reales", ["Hesacore Tour Grip Bullpadel", "ShockOut Dual Pro Grip", "Nox Custom Grip"], null, 1],
  ["grips-protectores-accesorios", "vs-comparison", "hesacore-vs-shockout-dual-pro-grip", "hesacore vs shockout dual pro grip", "Hesacore Tour Grip vs ShockOut Dual Pro Grip: Comparativa", ["Hesacore Tour Grip Bullpadel", "ShockOut Dual Pro Grip"], null, 1],
  ["grips-protectores-accesorios", "top-ranking", "mejores-regalos-accesorios-jugadores-padel", "mejores regalos y accesorios para jugadores de padel", "Mejores Regalos y Accesorios de Pádel Útiles en Amazon", ["Pascal Box 3B", "Hesacore Tour Grip", "Wilson Pro Overgrip Pack 12", "4on TotalGrip Spray", "Floky No Strain Sleeve"], null, 0],
  ["grips-protectores-accesorios", "product-type", "overgrips-perforados-secos-hiperhidrosis-sudor", "overgrips padel para manos sudorosas", "Mejores Overgrips Secos y Perforados para Manos Sudorosas", ["Tourna Grip Original XL", "Wilson Pro Overgrip Perforated", "Head Prime Tour", "4on TotalGrip Spray"], null, 0],
  ["grips-protectores-accesorios", "product-type", "protectores-pala-transparentes-rugosos-ligeros", "protectores pala padel transparentes ligeros", "Mejores Protectores de Pala Transparentes y Ultraligeros", ["Protector Transparente Rugoso Bullpadel", "Protector Nox Transparente", "ShockOut Protector", "Head Pro Spin Strips"], null, 0],
  ["grips-protectores-accesorios", "product-type", "gafas-proteccion-homologadas-padel", "gafas de proteccion para padel", "Mejores Gafas de Protección Homologadas para Pádel", ["Bollé Safety Contour", "Dunlop I-Armor", "Head Pro Elite Eyewear", "Oakley Flak 2.0"], null, 0],
  ["grips-protectores-accesorios", "product-type", "munequeras-coderas-epicondilitis-padel", "munequeras y coderas epicondilitis padel", "Mejores Muñequeras Largas y Coderas de Epicondilitis Pádel", ["Floky No Strain Sleeve", "Bauerfeind EpiTrain", "Bullpadel Muñequera Larga", "Nox Muñequera"], null, 0],
  ["grips-protectores-accesorios", "product-type", "sprays-geles-toallitas-agarre-resina-padel", "spray agarre padel sudor 4on gorilla gold", "Mejores Sprays, Geles y Toallitas de Agarre para Pádel", ["4on TotalGrip Spray", "Gorilla Gold Grip Enhancer", "Bullpadel Crystal Grip", "Dry Hands Gel"], null, 0],
  ["grips-protectores-accesorios", "single-product", "wilson-pro-overgrip-analisis", "wilson pro overgrip analisis", "Wilson Pro Overgrip: Análisis del Grip Favorito en Pádel", ["Wilson Pro Overgrip", "Head Prime Tour", "Tourna Grip Original XL"], null, 0],
  ["grips-protectores-accesorios", "single-product", "head-prime-tour-overgrip-analisis", "head prime tour overgrip analisis", "Head Prime Tour Overgrip: Análisis de Tacto y Absorción", ["Head Prime Tour", "Wilson Pro Overgrip", "Head Xtreme Soft"], null, 0],
  ["grips-protectores-accesorios", "single-product", "tourna-grip-original-xl-analisis", "tourna grip original xl analisis", "Tourna Grip Original XL: Análisis para Sudor Extremo", ["Tourna Grip Original XL", "Wilson Pro Overgrip Perforated", "Head Prime Tour"], null, 0],
  ["grips-protectores-accesorios", "single-product", "shockout-dual-pro-grip-antivibradores-analisis", "shockout dual pro grip y antivibradores analisis", "ShockOut Dual Pro Grip y Antivibradores: Análisis Real", ["ShockOut Dual Pro Grip", "ShockOut Dampeners", "Hesacore Tour Grip Bullpadel"], null, 0],
  ["grips-protectores-accesorios", "single-product", "nox-custom-grip-analisis", "nox custom grip analisis", "Nox Custom Grip: Análisis de Anillos Silicona Ajustables", ["Nox Custom Grip", "Hesacore Tour Grip Bullpadel", "ShockOut Dual Pro Grip"], null, 0],
  ["grips-protectores-accesorios", "single-product", "floky-no-strain-sleeve-analisis", "floky no strain sleeve padel analisis", "Floky No Strain Sleeve: Análisis del Manguito Biomecánico", ["Floky No Strain Sleeve", "Bauerfeind EpiTrain", "Hesacore Tour Grip"], null, 0],
  ["grips-protectores-accesorios", "single-product", "4on-totalgrip-spray-analisis", "4on totalgrip spray analisis", "4on TotalGrip Spray: Análisis contra Sudor y Humedad", ["4on TotalGrip Spray", "Gorilla Gold Grip Enhancer", "Bullpadel Crystal Grip"], null, 0],
  ["grips-protectores-accesorios", "single-product", "gorilla-gold-toallita-agarre-analisis", "gorilla gold grip enhancer analisis", "Gorilla Gold Grip Enhancer: Análisis de la Toallita Resina", ["Gorilla Gold Grip Enhancer", "4on TotalGrip Spray", "Bullpadel Crystal Grip"], null, 0],
  ["grips-protectores-accesorios", "single-product", "bullpadel-custom-weight-pesos-analisis", "bullpadel custom weight analisis", "Bullpadel Custom Weight: Análisis de Placas de Balance", ["Bullpadel Custom Weight Protector", "Bullpadel Custom Weight Grip", "Adidas Weight System"], null, 0],
  ["grips-protectores-accesorios", "single-product", "babolat-vs-original-overgrip-analisis", "babolat vs original overgrip analisis", "Babolat VS Original: Análisis del Overgrip Ultrafino", ["Babolat VS Original", "Wilson Pro Overgrip", "Head Prime Tour"], null, 0],
  ["grips-protectores-accesorios", "vs-comparison", "hesacore-bullpadel-vs-nox-custom-grip", "hesacore vs nox custom grip", "Hesacore Bullpadel vs Nox Custom Grip: Cuál Protege Más", ["Hesacore Tour Grip Bullpadel", "Nox Custom Grip"], null, 0],
  ["grips-protectores-accesorios", "vs-comparison", "wilson-pro-overgrip-vs-head-prime-tour", "wilson pro overgrip vs head prime tour", "Wilson Pro Overgrip vs Head Prime Tour: Duelo de Tacto", ["Wilson Pro Overgrip", "Head Prime Tour"], null, 0],
  ["grips-protectores-accesorios", "vs-comparison", "wilson-pro-overgrip-vs-tourna-grip", "wilson pro overgrip vs tourna grip", "Wilson Pro Overgrip vs Tourna Grip: Adherente vs Seco", ["Wilson Pro Overgrip", "Tourna Grip Original XL"], null, 0],
  ["grips-protectores-accesorios", "vs-comparison", "4on-totalgrip-spray-vs-gorilla-gold", "4on totalgrip spray vs gorilla gold", "4on TotalGrip Spray vs Gorilla Gold: Qué Quita Mejor el Sudor", ["4on TotalGrip Spray", "Gorilla Gold Grip Enhancer"], null, 0],

  // ================= CLUSTER 7: tecnica-tactica-reglamento (6 TX: 1 img, 2 day1 total TX) =================
  ["tecnica-tactica-reglamento", "top-ranking", "mejores-accesorios-entrenamiento-pista-padel", "mejores accesorios entrenamiento padel", "Mejores Accesorios de Entrenamiento en Pista de Pádel", ["Cesto Recogepelotas Head", "Tubo Recogepelotas TuboPlus", "Escalera Agilidad Pro", "Conos Entrenamiento Pista", "Slinger Bag Padel"], "Training wire ball basket filled with yellow padel balls, orange agility cones and a carbon racket positioned cleanly on a blue padel court", 2],
  ["tecnica-tactica-reglamento", "product-type", "ropa-tecnica-padel-transpirable-bolsillo-pelotas", "ropa tecnica de padel hombre y mujer", "Mejor Ropa Técnica de Pádel (Pantalón y Falda con Bolsillo)", ["Bullpadel Short Técnico", "Head Club Shorts", "Adidas Ergo Tennis/Padel Short", "Nox Pro Falda Short"], null, 1],
  ["tecnica-tactica-reglamento", "product-type", "maquinas-lanzapelotas-portatiles-padel", "maquinas lanzapelotas de padel portatiles", "Mejores Máquinas Lanzapelotas Portátiles de Pádel", ["Slinger Bag Padel", "Spinfire Pro 2", "Lobster Elite", "Pascual Launcher"], null, 0],
  ["tecnica-tactica-reglamento", "product-type", "cestos-tubos-recogepelotas-padel", "cestos y tubos recogepelotas de padel", "Mejores Cestos y Tubos Recogepelotas de Pádel para Clases", ["Head Ball Trolley", "Gamma Ballhopper", "Tourna Ballport", "Tubo Recogepelotas 15 Bolas"], null, 0],
  ["tecnica-tactica-reglamento", "product-type", "relojes-deportivos-gps-modo-padel", "relojes deportivos con modo padel", "Mejores Relojes Deportivos con Perfil Pádel y Contador", ["Garmin Forerunner 165", "Garmin Vivoactive 5", "Amazfit Active", "Apple Watch SE + Padel Tracker"], null, 0],
  ["tecnica-tactica-reglamento", "vs-comparison", "babolat-viper-vs-veron-vs-vertuo", "babolat viper vs veron vs vertuo", "Babolat Viper vs Veron vs Vertuo: Qué Gama Va con tu Nivel", ["Babolat Technical Viper", "Babolat Technical Veron", "Babolat Technical Vertuo"], null, 0],

  // ================= CLUSTER 8: entrenamiento-lesiones-mantenimiento (8 TX: 1 img, 2 day1 total TX) =================
  ["entrenamiento-lesiones-mantenimiento", "top-ranking", "mejores-accesorios-recuperacion-lesiones-padel", "accesorios prevencion lesiones recuperacion padel", "Mejores Accesorios de Calentamiento y Recuperación en Pádel", ["TheraBand FlexBar", "Theragun Relief", "Bandas Elásticas Hombro", "Foam Roller TriggerPoint", "Báscula Digital Precisión"], "Sports physical therapy and recovery kit with flexible green resistance bar, resistance bands, foam roller and padel racket beside a court bench", 2],
  ["entrenamiento-lesiones-mantenimiento", "single-product", "theraband-flexbar-epicondilitis-padel-analisis", "theraband flexbar epicondilitis padel analisis", "TheraBand FlexBar: Análisis para Rehabilitar Codo de Pádel", ["TheraBand FlexBar Verde", "TheraBand FlexBar Roja", "Floky No Strain Sleeve"], null, 1],
  ["entrenamiento-lesiones-mantenimiento", "product-type", "pistolas-masaje-muscular-recuperacion-padel", "pistolas de masaje recuperacion padel", "Mejores Pistolas de Masaje Muscular para Post-Partido", ["Theragun Relief", "Bob and Brad Q2 Mini", "Hypervolt Go 2", "Renpho R3 Mini"], null, 0],
  ["entrenamiento-lesiones-mantenimiento", "product-type", "bandas-elasticas-calentamiento-hombro-padel", "bandas elasticas calentamiento hombro padel", "Mejores Bandas Elásticas para Calentar Hombro en Pádel", ["TheraBand Set Resistencia", "Fit Simplify Bandas", "Decathlon Elastic Band", "TRX Bandas"], null, 0],
  ["entrenamiento-lesiones-mantenimiento", "product-type", "sales-electrolitos-hidratacion-torneos-padel", "electrolitos isotonicos sin azucar padel", "Mejores Electrolitos e Isotónicos para Partidos de Pádel", ["226ERS Hydrazero", "SiS Hydro Tablets", "High5 Zero", "Crown Sport Nutrition Isodrink"], null, 0],
  ["entrenamiento-lesiones-mantenimiento", "product-type", "basculas-digitales-precision-pesar-palas-padel", "bascula digital pesar palas de padel", "Mejores Básculas Digitales de Precisión para Pesar tu Pala", ["Etekcity Báscula 1g", "Ozeri Pronto Digital", "Beurer KS 19", "Taylor Precision Scale"], null, 0],
  ["entrenamiento-lesiones-mantenimiento", "vs-comparison", "nox-ml10-pro-cup-vs-nox-equation-advanced", "nox ml10 pro cup vs nox equation advanced", "Nox ML10 Pro Cup vs Nox Equation Advanced: Cuál Elegir", ["Nox ML10 Pro Cup", "Nox Equation Advanced"], null, 0],
  ["entrenamiento-lesiones-mantenimiento", "vs-comparison", "bullpadel-neuron-vs-nox-at10-18k", "bullpadel neuron vs nox at10 18k", "Bullpadel Neuron vs Nox AT10 18K Alum: Duelo Polivalente", ["Bullpadel Neuron", "Nox AT10 Luxury Genius 18K Alum"], null, 0],
);

// Wait: let's add the remaining VS comparisons & single products into Clusters to match exact subtype targets!
// Let's check current TX subtype counts before writing INFO_SPECS!
// Let's also fix cluster counts carefully: right now we have:
// Let's check exact counts via JS logic below and pad/verify our exact 180 TX + 160 INFO = 340!

// Add 14 more high-value VS & single-product items? Wait: let's count TX_SPECS.length right now!
// C1: 24, C2: 26, C3: 38, C4: 28, C5: 26, C6: 24, C7: 6, C8: 8 => 24+26+38+28+26+24+6+8 = 180 EXACTLY!!
// Wait let's verify subtype counts!
// Let's check: top-ranking, brand, product-type, vs-comparison, single-product.
// Let's swap a couple subtypes only if needed, OR let's count exact subtypes in TX_SPECS:
const stCount = {};
for (const r of TX_SPECS) stCount[r[1]] = (stCount[r[1]] || 0) + 1;

// ================= 160 INFORMATIONAL ARTICLES (Google Trends Spain & Latam) =================
// Cluster targets for INFO:
// C1=18 (4 day1), C2=18 (4 day1), C3=16 (3 day1), C4=16 (4 day1), C5=14 (3 day1), C6=16 (4 day1), C7=32 (5 day1), C8=30 (5 day1)
// Sum INFO = 18+18+16+16+14+16+32+30 = 160!
// Sum Day-1 INFO = 4+4+3+4+3+4+5+5 = 32!
// Sum Day-1 TX = 5+5+8+5+5+4+2+2 = 36!
// Total Day-1 = 36 + 32 = 68 (exact 20% of 340)!
// Per-cluster Day-1: C1=9, C2=9, C3=11, C4=9, C5=8, C6=8, C7=7, C8=7 => 68!

// Helper: [cluster, slug, primaryKeyword, title, amazonBrandsModels[], day1Flag(1|0)]
const INFO_SPECS = [
  // ---------- C1: palas-potencia-ataque (18 INFO, 4 Day-1) ----------
  ["palas-potencia-ataque", "como-hacer-remate-por-3-padel", "como hacer el remate por 3 en padel", "Cómo Hacer el Remate por 3 (x3) en Pádel Paso a Paso", ["Bullpadel Hack 04", "Babolat Technical Viper"], 1],
  ["palas-potencia-ataque", "como-hacer-remate-por-4-padel", "como hacer el remate por 4 en padel", "Remate por 4 (x4) en Pádel: Técnica, Zona y Altura", ["Head Extreme Pro", "Bullpadel Vertex 04"], 1],
  ["palas-potencia-ataque", "como-hacer-vibora-padel-efecto", "como hacer la vibora en padel", "Cómo Hacer la Víbora en Pádel: Efecto, Armado y Ángulo", ["Bullpadel Vertex 04", "Adidas Metalbone 3.4"], 1],
  ["palas-potencia-ataque", "diferencia-bandeja-y-vibora-padel", "diferencia entre bandeja y vibora en padel", "Diferencia Entre Bandeja y Víbora en Pádel: Cuándo Usar Cada Una", ["Nox AT10 18K Alum", "Bullpadel Vertex 04"], 1],
  ["palas-potencia-ataque", "como-hacer-remate-plano-traerla-tu-campo", "remate plano padel traerla a tu campo", "Remate Plano de Potencia en Pádel: Cómo Traerla a Tu Campo", ["Bullpadel Hack 04", "Adidas Metalbone HRD+"], 0],
  ["palas-potencia-ataque", "como-hacer-rulo-a-la-reja-padel", "como hacer el rulo a la reja padel", "El Rulo a la Reja en Pádel: Técnica del Efecto Liftado", ["Babolat Technical Viper", "Nox AT10 18K Alum"], 0],
  ["palas-potencia-ataque", "como-hacer-gancho-padel-defensa-alta", "golpe de gancho en padel tecnica", "El Gancho en Pádel: Cuándo Usarlo Ante Globos Pasados", ["Head Extreme Motion", "Bullpadel Neuron"], 0],
  ["palas-potencia-ataque", "amago-remate-dejada-por-alto-padel", "amago de remate y dejada por alto padel", "Amago de Remate y Dejada por Alto: Cómo Engañar en Red", ["Nox AT10 18K Alum", "Bullpadel Vertex 04"], 0],
  ["palas-potencia-ataque", "bajada-pared-cuchilla-ofensiva-padel", "bajada de pared ofensiva cuchilla padel", "Bajada de Pared de Cuchilla en Pádel: Técnica Ofensiva", ["Bullpadel Vertex 04", "Siux Fenix Pro 4"], 0],
  ["palas-potencia-ataque", "balance-alto-pala-padel-palanca-remate", "balance alto en pala de padel ventajas riesgos", "Balance Alto en Palas de Pádel (>27 cm): Física y Palanca", ["Bullpadel Hack 04", "Head Extreme Pro"], 0],
  ["palas-potencia-ataque", "posicion-reves-padel-funciones-tacticas", "como jugar en el reves en padel", "Cómo Jugar en el Revés en Pádel: Cobertura y Definición", ["Bullpadel Vertex 04", "Adidas Metalbone 3.4"], 0],
  ["palas-potencia-ataque", "volea-de-ataque-profunda-reja-padel", "volea de ataque profunda padel", "Volea de Ataque en Pádel: Cómo Apretar sin Perder Control", ["Babolat Technical Viper", "Head Extreme Pro"], 0],
  ["palas-potencia-ataque", "como-bloquear-remate-rival-en-la-red", "como bloquear un remate en padel", "Cómo Bloquear un Remate en Pádel y Contraatacar en Red", ["Nox AT10 18K Alum", "Bullpadel Neuron"], 0],
  ["palas-potencia-ataque", "salida-por-la-puerta-juego-exterior-padel", "como hacer salida por la puerta en padel", "Salida por la Puerta en Pádel: Técnica y Requisitos FIP", ["Adidas Metalbone 3.4", "Head Speed Pro"], 0],
  ["palas-potencia-ataque", "como-generar-efecto-kick-liftado-remate", "efecto kick liftado remate padel", "Efecto Kick Liftado en Pádel: Pronación y Punto de Impacto", ["Babolat Technical Viper", "Bullpadel Hack 04"], 0],
  ["palas-potencia-ataque", "rugoso-arena-vs-relieve-3d-en-palas-padel", "rugoso arena vs relieve 3d pala padel", "Rugoso Arena vs Relieve 3D en Palas: Cuál Da Más Efecto", ["Bullpadel Vertex 04", "Nox AT10 18K Alum"], 0],
  ["palas-potencia-ataque", "cuando-cambiar-pala-control-por-potencia", "cuando pasar de pala de control a potencia", "Cuándo Pasar de una Pala de Control a una de Potencia", ["Bullpadel Vertex 04 Comfort", "Nox AT10 18K Alum"], 0],
  ["palas-potencia-ataque", "como-jugar-con-zurdo-en-pareja-padel", "tactica pareja diestro y zurdo en padel", "Táctica de Pareja Diestro + Zurdo: Dos Remates en el Centro", ["Head Extreme Pro", "Adidas Metalbone 3.4"], 0],

  // ---------- C2: palas-control-punto-dulce (18 INFO, 4 Day-1) ----------
  ["palas-control-punto-dulce", "como-elegir-pala-padel-epicondilitis", "como elegir pala de padel para epicondilitis", "Cómo Elegir Pala de Pádel si Tienes Epicondilitis (Codo)", ["Royal Padel M27 Poly", "Nox ML10 Pro Cup"], 1],
  ["palas-control-punto-dulce", "como-hacer-globo-perfecto-padel", "como hacer un buen globo en padel", "El Globo Perfecto en Pádel: Altura, Piernas y Profundidad", ["Nox ML10 Pro Cup", "Bullpadel Neuron"], 1],
  ["palas-control-punto-dulce", "como-hacer-chiquita-padel-subir-red", "como hacer la chiquita en padel", "La Chiquita en Pádel: Cómo Tirarla a los Pies y Ganar Red", ["Nox ML10 Pro Cup", "Adidas Cross It Light"], 1],
  ["palas-control-punto-dulce", "que-es-punto-dulce-pala-padel", "que es el punto dulce de una pala de padel", "Qué Es el Punto Dulce de una Pala y Cómo Afecta a tu Juego", ["Nox ML10 Pro Cup", "StarVie Metheora Dual"], 1],
  ["palas-control-punto-dulce", "goma-eva-soft-vs-eva-hard-vs-polietileno", "diferencia goma eva soft hard y polietileno padel", "Goma EVA Soft vs EVA Hard vs Polietileno en Palas de Pádel", ["Royal Padel M27 Poly", "Nox ML10 Pro Cup"], 0],
  ["palas-control-punto-dulce", "posicion-drive-derecha-padel-tactica", "como jugar en el drive derecha en padel", "Cómo Jugar en el Drive (Derecha) en Pádel: Paciencia y Volumen", ["Bullpadel Neuron", "Nox ML10 Pro Cup"], 0],
  ["palas-control-punto-dulce", "salida-de-pared-fondo-defensa-padel", "como hacer salida de pared de fondo en padel", "Salida de Pared de Fondo en Pádel: Lectura y Colocación", ["Nox ML10 Pro Cup", "Babolat Counter Vertuo"], 0],
  ["palas-control-punto-dulce", "doble-pared-que-abre-y-que-cierra-padel", "como defender doble pared en padel", "Doble Pared que Abre y que Cierra en Pádel: Cómo Leer Giros", ["Nox ML10 Pro Cup", "StarVie Metheora Dual"], 0],
  ["palas-control-punto-dulce", "contrapared-de-fondo-y-lateral-padel", "como hacer la contrapared en padel", "La Contrapared en Pádel: Recurso Defensivo de Emergencia", ["Nox ML10 Pro Cup", "Head Zephyr UL"], 0],
  ["palas-control-punto-dulce", "volea-de-bloqueo-control-en-la-red-padel", "volea de bloqueo control en padel", "Volea de Bloqueo en Pádel: Cómo Quitar Velocidad al Rival", ["Adidas Cross It Light", "Bullpadel Ionic Control"], 0],
  ["palas-control-punto-dulce", "la-dormilona-padel-tecnica-toque", "como hacer la dormilona en padel", "La Dormilona en Pádel: Técnica de Muñeca Suave tras Remate", ["Nox ML10 Pro Cup", "Nox AT10 18K Alum"], 0],
  ["palas-control-punto-dulce", "como-defender-bolas-pegadas-cristal-lateral", "como defender bolas pegadas al cristal lateral padel", "Cómo Defender Bolas Pegadas al Cristal Lateral y Malla", ["Babolat Counter Vertuo", "Nox ML10 Pro Cup"], 0],
  ["palas-control-punto-dulce", "como-jugar-contra-rivales-pegadores-padel", "como ganar a rivales pegadores en padel", "Cómo Ganar a Rivales Muy Pegadores: Ritmo Bajo y Chiquita", ["Bullpadel Neuron", "Nox ML10 Pro Cup"], 0],
  ["palas-control-punto-dulce", "como-jugar-contra-pasabolas-defensivos-padel", "como ganar a pasabolas en padel", "Cómo Ganar a Jugadores Pasabolas en Pádel sin Desesperarte", ["Nox AT10 18K Alum", "Adidas Metalbone CTRL"], 0],
  ["palas-control-punto-dulce", "peso-ideal-pala-padel-mujer-y-junior", "peso ideal pala de padel para mujer y ninos", "Peso Ideal de Pala de Pádel para Mujer y Jugadores Junior", ["Head Zephyr UL", "Adidas Cross It Light"], 0],
  ["palas-control-punto-dulce", "balance-bajo-en-cm-como-medirlo-en-casa", "como medir el balance de una pala de padel en casa", "Cómo Medir el Balance Real de tu Pala en Casa (en cm)", ["Nox ML10 Pro Cup", "Bullpadel Ionic Control"], 0],
  ["palas-control-punto-dulce", "puente-cerrado-vs-abierto-vibraciones-pala", "puente cerrado vs puente abierto pala padel", "Puente Cerrado vs Puente Abierto en Palas: Vibración y Aerodinámica", ["Royal Padel M27 Poly", "Bullpadel Neuron"], 0],
  ["palas-control-punto-dulce", "errores-empunadura-causan-dolor-codo-padel", "errores de tecnica que causan codo de tenista en padel", "5 Errores Técnicos que Causan Epicondilitis Jugando al Pádel", ["Royal Padel 790 Whip", "Hesacore Tour Grip Bullpadel"], 0],

  // ---------- C3: palas-polivalentes-calidad-precio (16 INFO, 3 Day-1) ----------
  ["palas-polivalentes-calidad-precio", "diferencia-carbono-3k-12k-18k-24k-palas-padel", "diferencia entre carbono 3k 12k 18k y 24k padel", "Carbono 3K vs 12K vs 18K vs 24K en Palas: Cuál Es Más Duro", ["Nox AT10 18K Alum", "Bullpadel Vertex 04"], 1],
  ["palas-polivalentes-calidad-precio", "forma-redonda-vs-lagrima-vs-diamante-padel", "forma redonda lagrima o diamante pala padel", "Forma Redonda vs Lágrima vs Diamante: Guía Completa", ["Nox ML10 Pro Cup", "Nox AT10 18K Alum", "Bullpadel Hack 04"], 1],
  ["palas-polivalentes-calidad-precio", "que-peso-pala-padel-elegir-guia", "que peso de pala de padel elegir", "Qué Peso de Pala de Pádel Elegir: Tabla por Altura y Nivel", ["Head Flash Pro", "Nox Equation Advanced"], 1],
  ["palas-polivalentes-calidad-precio", "fibra-de-vidrio-vs-fibra-de-carbono-padel", "fibra de vidrio vs fibra de carbono pala padel", "Fibra de Vidrio vs Fibra de Carbono en Palas de Pádel", ["Head Flash Pro", "Nox AT10 18K Alum"], 0],
  ["palas-polivalentes-calidad-precio", "salida-de-bola-vs-potencia-pala-padel", "diferencia entre salida de bola y potencia padel", "Salida de Bola vs Potencia en Pádel: El Error al Comprar", ["Nox Equation Advanced", "Babolat Technical Viper"], 0],
  ["palas-polivalentes-calidad-precio", "como-detectar-pala-padel-falsificada-replica", "como saber si una pala de padel es original o falsa", "Cómo Detectar una Pala de Pádel Falsificada Antes de Comprar", ["Bullpadel Vertex 04", "Nox AT10 18K Alum"], 0],
  ["palas-polivalentes-calidad-precio", "cuanto-dura-una-pala-de-padel-vida-util", "cuanto dura una pala de padel", "Cuánto Dura una Pala de Pádel y Señales de Goma Fatigada", ["Nox ML10 Pro Cup", "Bullpadel Ionic Control"], 0],
  ["palas-polivalentes-calidad-precio", "pala-padel-verano-vs-invierno-temperatura-goma", "como afecta el frio y calor a la pala de padel", "Cómo Cambia tu Pala en Verano vs Invierno (Dilatación EVA)", ["Nox AT10 18K Alum", "Head Speed Pro"], 0],
  ["palas-polivalentes-calidad-precio", "jugar-padel-altitud-vs-nivel-del-mar", "como afecta la altitud y humedad al padel", "Jugar al Pádel en Altitud vs Nivel del Mar: Pala y Bola", ["Head Padel Pro", "Nox AT10 18K Alum"], 0],
  ["palas-polivalentes-calidad-precio", "como-pasar-del-tenis-al-padel-errores", "como pasar del tenis al padel consejos", "Cómo Pasar del Tenis al Pádel: Vicios que Debes Corregir", ["Wilson Bela Pro V2.5", "Head Speed Pro"], 0],
  ["palas-polivalentes-calidad-precio", "errores-al-comprar-primera-pala-padel", "errores al comprar tu primera pala de padel", "7 Errores Típicos al Comprar tu Primera Pala de Pádel", ["Head Flash Pro", "Bullpadel Indiga CTR"], 0],
  ["palas-polivalentes-calidad-precio", "palas-temporada-anterior-vs-nuevas-merita", "merece la pena comprar pala padel temporada anterior", "Palas de Temporada Anterior vs Nuevas: ¿Realmente Cambian?", ["Bullpadel Vertex 04", "Nox AT10 12K"], 0],
  ["palas-polivalentes-calidad-precio", "agujereado-troquelado-pala-padel-un-agujero", "como influyen los agujeros en una pala de padel", "Agujereado y Palas de un Solo Agujero: Aerodinámica Real", ["Head Extreme One", "Bullpadel Neuron"], 0],
  ["palas-polivalentes-calidad-precio", "cuanto-cuesta-empezar-jugar-padel-presupuesto", "cuanto cuesta jugar al padel presupuesto inicial", "Cuánto Cuesta Jugar al Pádel: Presupuesto España y Latam", ["Head Flash Pro", "Asics Gel-Dedicate 8 Padel"], 0],
  ["palas-polivalentes-calidad-precio", "carbono-aluminizado-vs-carbono-normal-padel", "que es el carbono aluminizado en palas de padel", "Carbono Aluminizado en Palas de Pádel: Qué Aporta en Pista", ["Nox AT10 18K Alum", "Adidas Cross It Light"], 0],
  ["palas-polivalentes-calidad-precio", "garantia-pala-padel-rotura-marco-que-cubre", "que cubre la garantia de una pala de padel", "Garantía de Palas de Pádel: Qué Roturas Cubre y Cuáles No", ["Bullpadel Vertex 04", "Nox ML10 Pro Cup"], 0],

  // ---------- C4: zapatillas-calzado-padel (16 INFO, 4 Day-1) ----------
  ["zapatillas-calzado-padel", "suela-clay-vs-omni-vs-mixta-zapatillas-padel", "diferencia suela clay omni y mixta padel", "Suela Clay (Espiga) vs Omni vs Mixta New Padel: Cuál Elegir", ["Asics Gel-Resolution 9 Padel", "Babolat Jet Premura 2"], 1],
  ["zapatillas-calzado-padel", "por-que-no-jugar-padel-zapatillas-running", "se puede jugar al padel con zapatillas de running", "Por Qué Nunca Debes Jugar al Pádel con Zapatillas de Running", ["Asics Gel-Challenger 14 Padel", "Joma Slam Men"], 1],
  ["zapatillas-calzado-padel", "como-elegir-talla-zapatillas-padel-guia", "como elegir talla de zapatillas de padel", "Cómo Elegir tu Talla de Zapatillas de Pádel sin Ampollas", ["Asics Gel-Resolution 9 Padel", "Babolat Jet Premura 2"], 1],
  ["zapatillas-calzado-padel", "como-evitar-resbalar-pista-padel-arena", "como evitar resbalar en pista de padel con arena", "Cómo Evitar Resbalar en Pistas de Pádel con Mucha Arena", ["Asics Gel-Resolution 9 Padel", "Bullpadel Hack Vibram"], 1],
  ["zapatillas-calzado-padel", "cesped-fibrilado-con-arena-vs-monofilamento-mondo", "diferencia pista padel con arena y sin arena mondo", "Césped Fibrilado con Arena vs Monofilamento Mondo sin Arena", ["Head Motion Pro Padel", "Babolat Jet Premura 2"], 0],
  ["zapatillas-calzado-padel", "fascitis-plantar-en-padel-causas-calzado", "fascitis plantar en padel calzado y prevencion", "Fascitis Plantar en Pádel: Relación con el Calzado y Solución", ["Nox AT10 Lux", "Asics Gel-Resolution 9 Padel"], 0],
  ["zapatillas-calzado-padel", "rotura-gemelo-sindrome-pedrada-padel", "sindrome de la pedrada rotura gemelo padel", "Rotura de Gemelo (Síndrome de la Pedrada) en Pádel: Prevención", ["Asics Gel-Resolution 9 Padel", "Bullpadel Hack Vibram"], 0],
  ["zapatillas-calzado-padel", "esguince-tobillo-padel-estabilidad-lateral", "como prevenir esguince de tobillo en padel", "Cómo Prevenir Esguinces de Tobillo en Frenadas de Pádel", ["Asics Gel-Resolution 9 Padel", "Babolat Movea"], 0],
  ["zapatillas-calzado-padel", "dolor-rodilla-menisco-padel-giros-suela", "dolor de rodilla al jugar padel suela zapatillas", "Dolor de Rodilla en Pádel: Por Qué la Suela Bloquea el Giro", ["Wilson Hurakn Pro", "Head Motion Pro Padel"], 0],
  ["zapatillas-calzado-padel", "como-limpiar-lavar-zapatillas-padel-suela", "como limpiar zapatillas de padel sin estropearlas", "Cómo Limpiar y Secar Zapatillas de Pádel sin Dañar la Suela", ["Asics Gel-Challenger 14 Padel", "Babolat Jet Premura 2"], 0],
  ["zapatillas-calzado-padel", "cuando-cambiar-zapatillas-padel-desgaste", "cada cuanto cambiar zapatillas de padel", "Cuándo Cambiar tus Zapatillas de Pádel: Señales de Desgaste", ["Asics Gel-Resolution 9 Padel", "Bullpadel Hack Vibram"], 0],
  ["zapatillas-calzado-padel", "split-step-juego-de-pies-padel-ejercicios", "que es el split step en padel ejercicios", "Split-Step y Juego de Pies en Pádel: Llega Antes a Cada Bola", ["Asics Solution Speed FF 3 Padel", "Babolat Jet Premura 2"], 0],
  ["zapatillas-calzado-padel", "zapatillas-tenis-all-court-sirven-para-padel", "sirven zapatillas de tenis all court para padel", "¿Sirven las Zapatillas de Tenis All Court para Jugar al Pádel?", ["Asics Gel-Challenger 14 Padel", "Head Revolt Pro 4.5 Clay"], 0],
  ["zapatillas-calzado-padel", "calcetines-tecnicos-padel-evitar-ampollas", "mejores calcetines para evitar ampollas en padel", "Cómo Evitar Ampollas y Uñas Negras en Partidos de Pádel", ["Asics Gel-Resolution 9 Padel", "Nox AT10 Lux"], 0],
  ["zapatillas-calzado-padel", "plantillas-ortopedicas-deportivas-en-padel", "plantillas deportivas para jugar al padel", "Plantillas Deportivas y Amortiguación en Pádel: Cuándo Usarlas", ["Nox AT10 Lux", "Babolat Movea"], 0],
  ["zapatillas-calzado-padel", "tendinitis-aquiles-padel-drop-calzado", "tendinitis de aquiles en padel drop zapatilla", "Tendinitis del Tendón de Aquiles en Pádel y el Drop del Calzado", ["Asics Gel-Resolution 9 Padel", "Nox AT10 Lux"], 0],

  // ---------- C5: pelotas-presurizadores-paleteros (14 INFO, 3 Day-1) ----------
  ["pelotas-presurizadores-paleteros", "cuantos-partidos-dura-bote-pelotas-padel", "cuantos partidos dura un bote de pelotas de padel", "Cuántos Partidos Dura un Bote de Pelotas de Pádel Realmente", ["Head Padel Pro S+", "Pascal Box 3B"], 1],
  ["pelotas-presurizadores-paleteros", "como-funciona-presurizador-pelotas-padel-psi", "como funciona un presurizador de pelotas de padel psi", "Cómo Funciona un Presurizador de Pelotas y a Qué PSI Ponerlo", ["Pascal Box 3B", "Tuboplus X3"], 1],
  ["pelotas-presurizadores-paleteros", "no-dejar-pala-padel-maletero-coche-calor", "por que no dejar pala de padel en el coche calor", "Por Qué Nunca Debes Dejar tu Pala en el Maletero del Coche", ["Bullpadel Vertex BPP", "Nox AT10 Competition XL"], 1],
  ["pelotas-presurizadores-paleteros", "diferencia-pelota-tenis-vs-pelota-padel", "diferencia entre pelota de tenis y pelota de padel", "Diferencia Entre Pelota de Tenis y Pelota de Pádel (Presión FIP)", ["Head Padel Pro", "Bullpadel Next Pro"], 0],
  ["pelotas-presurizadores-paleteros", "presion-oficial-fip-altura-bote-pelota-padel", "presion oficial fip pelota de padel bote", "Presión Oficial FIP y Altura de Bote de las Pelotas de Pádel", ["Bullpadel Next Pro", "Wilson Premier Padel Speed"], 0],
  ["pelotas-presurizadores-paleteros", "para-que-sirve-bolsillo-thermo-paletero", "para que sirve compartimento termico paletero padel", "Para Qué Sirve el Bolsillo Térmico Thermo de un Paletero", ["Bullpadel Vertex BPP", "Adidas Multigame"], 0],
  ["pelotas-presurizadores-paleteros", "como-organizar-paletero-padel-torneo", "que llevar en el paletero de padel checklist", "Qué Llevar en el Paletero de Pádel: Checklist para Torneos", ["Nox AT10 Competition XL", "Head Tour Backpack"], 0],
  ["pelotas-presurizadores-paleteros", "cuanto-ahorras-con-presurizador-pelotas-calculo", "merece la pena un presurizador de pelotas padel ahorro", "¿Merece la Pena un Presurizador? Cálculo Real de Ahorro Anual", ["Pascal Box 3B", "Ball Rescuer"], 0],
  ["pelotas-presurizadores-paleteros", "como-limpiar-quitar-mal-olor-paletero-padel", "como lavar y quitar mal olor paletero padel", "Cómo Lavar y Quitar el Mal Olor del Zapatillero de tu Paletero", ["Bullpadel Hack BPP", "Head Pro X Padel Bag L"], 0],
  ["pelotas-presurizadores-paleteros", "pelotas-padel-humedas-lluvia-como-secarlas", "que pasa si se mojan las pelotas de padel", "Pelotas de Pádel Mojadas: Por Qué Pesan Más y Si Se Recuperan", ["Head Padel Pro S+", "Bullpadel Next Pro"], 0],
  ["pelotas-presurizadores-paleteros", "como-reciclar-pelotas-padel-gastadas", "donde reciclar pelotas de padel viejas", "Qué Hacer y Cómo Reciclar Pelotas de Pádel Desgastadas", ["Pascal Box 3B", "Head Padel Pro"], 0],
  ["pelotas-presurizadores-paleteros", "viajar-avion-con-pala-padel-equipaje-mano", "se puede llevar pala de padel en equipaje de mano avion", "¿Se Puede Llevar Pala de Pádel en el Equipaje de Mano en Avión?", ["Head Tour Backpack", "Bullpadel Vertex Backpack"], 0],
  ["pelotas-presurizadores-paleteros", "presurizador-con-bomba-vs-ahorrador-rosca", "diferencia presurizador con bomba y tubo rosca padel", "Presurizador con Bomba vs Tubo de Rosca: Diferencias Reales", ["Pascal Box 3B", "Tuboplus X3"], 0],
  ["pelotas-presurizadores-paleteros", "como-guardar-palas-padel-en-casa-invierno", "como guardar palas de padel en casa", "Cómo Guardar tus Palas de Pádel en Casa para Que Duren Años", ["Bullpadel Vertex BPP", "Nox AT10 Competition XL"], 0],

  // ---------- C6: grips-protectores-accesorios (16 INFO, 4 Day-1) ----------
  ["grips-protectores-accesorios", "como-poner-overgrip-padel-paso-a-paso", "como poner un overgrip de padel", "Cómo Poner un Overgrip de Pádel Paso a Paso (Diestros y Zurdos)", ["Wilson Pro Overgrip", "Head Prime Tour"], 1],
  ["grips-protectores-accesorios", "cuantos-overgrips-poner-pala-padel-grosor", "cuantos overgrips poner en una pala de padel", "Cuántos Overgrips Poner en tu Pala Según el Tamaño de tu Mano", ["Wilson Pro Overgrip", "Babolat VS Original"], 1],
  ["grips-protectores-accesorios", "como-poner-protector-pala-padel-sin-burbujas", "como poner y quitar protector pala de padel", "Cómo Poner y Quitar un Protector de Pala sin Levantar Pintura", ["Protector Transparente Rugoso Bullpadel", "Protector Nox Transparente"], 1],
  ["grips-protectores-accesorios", "como-instalar-hesacore-sin-romperlo-truco", "como poner grip hesacore en pala de padel", "Cómo Instalar el Grip Hesacore en tu Pala en 2 Minutos", ["Hesacore Tour Grip Bullpadel", "Wilson Pro Overgrip"], 1],
  ["grips-protectores-accesorios", "diferencia-entre-grip-y-overgrip-padel", "diferencia entre grip y overgrip en padel", "Diferencia Entre Grip Original y Overgrip en Pádel", ["Wilson Pro Overgrip", "ShockOut Dual Pro Grip"], 0],
  ["grips-protectores-accesorios", "cuanto-peso-anade-overgrip-protector-hesacore", "cuanto pesa un overgrip protector y hesacore padel", "Cuánto Peso y Balance Añaden Protector, Hesacore y Overgrips", ["Bullpadel Custom Weight Protector", "Hesacore Tour Grip Bullpadel"], 0],
  ["grips-protectores-accesorios", "cada-cuanto-cambiar-overgrip-padel", "cada cuanto cambiar el overgrip de padel", "Cada Cuántos Partidos Cambiar el Overgrip para Evitar Lesiones", ["Wilson Pro Overgrip", "Head Prime Tour"], 0],
  ["grips-protectores-accesorios", "como-evitar-que-resbale-pala-sudor-manos", "como evitar que se resbale la pala de padel por sudor", "Manos Sudorosas en Pádel: Overgrip, Spray y Muñequera Ideal", ["Tourna Grip Original XL", "4on TotalGrip Spray"], 0],
  ["grips-protectores-accesorios", "donde-colocar-antivibradores-agujeros-pala", "donde poner los antivibradores en la pala de padel", "Dónde Colocar los Antivibradores ShockOut en los Agujeros", ["ShockOut Dampeners", "ShockOut Dual Pro Grip"], 0],
  ["grips-protectores-accesorios", "como-cambiar-lavar-cordon-seguridad-pala", "como cambiar cordon de seguridad pala padel smartstrap", "Cómo Cambiar y Lavar el Cordón de Seguridad (Smartstrap)", ["Nox AT10 18K Alum", "Bullpadel Vertex 04"], 0],
  ["grips-protectores-accesorios", "como-modificar-balance-pala-plomo-custom-weight", "como cambiar el balance de una pala de padel con pesos", "Cómo Subir o Bajar el Balance de tu Pala con Placas de Peso", ["Bullpadel Custom Weight Protector", "Adidas Metalbone 3.4"], 0],
  ["grips-protectores-accesorios", "overgrip-blanco-vs-colores-absorcion-sudor", "por que los profesionales usan overgrip blanco padel", "Por Qué el Overgrip Blanco Agarra Mejor que los de Colores", ["Wilson Pro Overgrip", "Head Prime Tour"], 0],
  ["grips-protectores-accesorios", "sirven-gafas-padel-prevencion-golpes-ojo", "es recomendable usar gafas protectoras en padel", "Lesiones Oculares en Pádel: Cuándo Usar Gafas Homologadas", ["Bollé Safety Contour", "Dunlop I-Armor"], 0],
  ["grips-protectores-accesorios", "quitar-grip-base-antes-de-poner-hesacore", "se quita el grip original para poner hesacore", "¿Se Quita el Grip Base para Poner Hesacore o ShockOut?", ["Hesacore Tour Grip Bullpadel", "ShockOut Dual Pro Grip"], 0],
  ["grips-protectores-accesorios", "como-quitar-pegamento-viejo-protector-pala", "como quitar restos de pegamento protector pala padel", "Cómo Quitar Restos de Pegamento del Protector sin Dañar Carbono", ["Protector Transparente Rugoso Bullpadel", "Protector Nox Transparente"], 0],
  ["grips-protectores-accesorios", "cinta-aislante-final-overgrip-como-fijarla", "como rematar cinta final overgrip padel", "Cómo Rematar y Fijar el Overgrip sin que Se Despegue Jugando", ["Wilson Pro Overgrip", "Babolat VS Original"], 0],

  // ---------- C7: tecnica-tactica-reglamento (32 INFO, 5 Day-1) ----------
  ["tecnica-tactica-reglamento", "reglamento-oficial-padel-fip-resumen", "reglamento oficial de padel fip medidas y reglas", "Reglamento Oficial de Pádel FIP: Medidas, Red y Reglas Clave", ["Bullpadel Next Pro", "Head Padel Pro"], 1],
  ["tecnica-tactica-reglamento", "empunadura-continental-padel-como-agarrar", "empunadura continental en padel como agarrar la pala", "Empuñadura Continental en Pádel: Cómo Agarrar Bien la Pala", ["Wilson Pro Overgrip", "Nox ML10 Pro Cup"], 1],
  ["tecnica-tactica-reglamento", "como-hacer-la-bandeja-padel-paso-a-paso", "como hacer la bandeja en padel paso a paso", "Cómo Hacer la Bandeja en Pádel: Armado, Impacto y Recuperación", ["Nox AT10 18K Alum", "Bullpadel Neuron"], 1],
  ["tecnica-tactica-reglamento", "niveles-padel-playtomic-1-al-7-equivalencia", "niveles de padel playtomic equivalencia categorias", "Niveles de Pádel del 1.0 al 7.0: Equivalencia Playtomic", ["Nox Equation Advanced", "Head Flash Pro"], 1],
  ["tecnica-tactica-reglamento", "teoria-del-limpiaparabrisas-padel-pareja", "teoria del limpiaparabrisas en padel posicionamiento", "Teoría del Limpiaparabrisas en Pádel: Muévete en Pareja", ["Bullpadel Neuron", "Asics Gel-Resolution 9 Padel"], 1],
  ["tecnica-tactica-reglamento", "como-sacar-en-padel-reglas-altura-cintura", "como sacar en padel reglamento altura cintura", "El Saque en Pádel: Regla de la Cintura y Mejores Direcciones", ["Head Padel Pro S+", "Nox ML10 Pro Cup"], 0],
  ["tecnica-tactica-reglamento", "como-restar-saque-padel-estrategia", "como hacer un buen resto en padel", "El Resto en Pádel: Cuándo Tirar Globo, Chiquita o Paralelo", ["Nox ML10 Pro Cup", "Bullpadel Ionic Control"], 0],
  ["tecnica-tactica-reglamento", "golpe-derecha-y-reves-fondo-pista-padel", "tecnica derecha y reves fondo pista padel", "Derecha y Revés de Fondo en Pádel: Armado Corto y Pies", ["Head Flash Pro", "Nox Equation Advanced"], 0],
  ["tecnica-tactica-reglamento", "zona-de-transicion-tierra-de-nadie-padel", "zona de transicion tierra de nadie en padel", "La Zona de Transición (Tierra de Nadie): Cómo Cruzarla Bien", ["Asics Solution Speed FF 3 Padel", "Bullpadel Neuron"], 0],
  ["tecnica-tactica-reglamento", "tactica-nevera-padel-como-hacerla-y-salir", "que es la nevera en padel y como salir", "La Nevera en Pádel: Cómo Aplicarla y Cómo Romperla", ["Nox AT10 18K Alum", "Bullpadel Vertex 04"], 0],
  ["tecnica-tactica-reglamento", "cuando-jugar-cruzado-vs-paralelo-padel", "cuando jugar cruzado y cuando paralelo en padel", "Cuándo Jugar Cruzado y Cuándo Arriesgar al Paralelo en Pádel", ["Nox ML10 Pro Cup", "Bullpadel Neuron"], 0],
  ["tecnica-tactica-reglamento", "saque-a-la-australiana-y-senas-espalda-padel", "saque a la australiana en padel y senas", "Saque a la Australiana en Pádel y Código de Señas en Espalda", ["Bullpadel Vertex 04", "Nox AT10 18K Alum"], 0],
  ["tecnica-tactica-reglamento", "reglas-dudosas-padel-red-invasion-pico-foco", "reglas dudosas del padel tocar red invasion foco", "10 Reglas Dudosas del Pádel (Red, Invasión, Pico y Doble Golpe)", ["Bullpadel Next Pro", "Head Padel Pro"], 0],
  ["tecnica-tactica-reglamento", "punto-de-oro-vs-ventaja-padel-estrategia", "punto de oro en padel reglas y estrategia", "Punto de Oro vs Ventaja en Pádel: Reglas y Táctica Decisiva", ["Nox AT10 18K Alum", "Bullpadel Hack 04"], 0],
  ["tecnica-tactica-reglamento", "como-jugar-tie-break-cerrar-partidos-padel", "como jugar tie break y cerrar partidos en padel", "Cómo Jugar el Tie-Break y Cerrar Partidos Apretados en Pádel", ["Nox ML10 Pro Cup", "Bullpadel Neuron"], 0],
  ["tecnica-tactica-reglamento", "jugar-padel-con-viento-sol-lluvia-outdoor", "consejos jugar padel con viento y sol outdoor", "Cómo Jugar al Pádel con Viento, Sol de Cara o Humedad", ["Head Padel Pro S+", "Bollé Safety Contour"], 0],
  ["tecnica-tactica-reglamento", "diferencias-pista-padel-indoor-vs-outdoor", "diferencias jugar padel indoor vs outdoor", "Pista Indoor vs Outdoor en Pádel: Altura, Bola y Táctica", ["Head Padel Pro", "Bullpadel Next Pro"], 0],
  ["tecnica-tactica-reglamento", "diferencias-padel-tenis-pickleball-padel-individual", "diferencias entre padel tenis y pickleball", "Pádel vs Tenis vs Pickleball vs Pádel 1vs1: Comparativa Real", ["Head Flash Pro", "Wilson Bela Pro V2.5"], 0],
  ["tecnica-tactica-reglamento", "que-es-torneo-americano-pozo-padel-organizar", "como funciona un torneo americano o pozo de padel", "Torneo Americano y Pozo de Pádel: Cómo Se Organiza y Puntúa", ["Head Padel Pro S+", "Bullpadel Next Pro"], 0],
  ["tecnica-tactica-reglamento", "sistema-puntos-premier-padel-major-p1-p2", "sistema de puntos premier padel major p1 p2", "Circuito Premier Padel: Diferencias Entre Major, P1, P2 y Finals", ["Bullpadel Vertex 04", "Nox AT10 18K Alum"], 0],
  ["tecnica-tactica-reglamento", "tactica-padel-mixto-estrategia-pareja", "consejos tactica padel mixto", "Táctica en Pádel Mixto: Cómo Repartir Espacios y Globos", ["Adidas Cross It Light", "Bullpadel Neuron"], 0],
  ["tecnica-tactica-reglamento", "como-entrenar-padel-solo-contra-pared", "ejercicios para entrenar padel solo contra la pared", "Ejercicios para Entrenar Pádel Solo Contra una Pared o Frontón", ["Nox ML10 Pro Cup", "Head Padel Pro"], 0],
  ["tecnica-tactica-reglamento", "como-devolver-saque-al-cristal-lateral", "como restar saque al cristal lateral en padel", "Cómo Devolver un Saque Cortado al Cristal Lateral sin Fallar", ["Nox ML10 Pro Cup", "Babolat Counter Vertuo"], 0],
  ["tecnica-tactica-reglamento", "ejercicios-calentamiento-en-pista-5-minutos", "como pelotear calentamiento pista padel 5 minutos", "Cómo Aprovechar los 5 Minutos de Peloteo Antes del Partido", ["Head Padel Pro", "Bullpadel Ionic Control"], 0],
  ["tecnica-tactica-reglamento", "cuando-subir-a-la-red-y-cuando-retroceder", "cuando subir a la red en padel", "Cuándo Subir a la Red y Cuándo Recuperar el Fondo en Pádel", ["Asics Solution Speed FF 3 Padel", "Nox AT10 18K Alum"], 0],
  ["tecnica-tactica-reglamento", "comunicacion-en-pareja-padel-quien-va-centro", "quien va a la bola del centro en padel", "Quién Va a la Bola del Centro en Pádel: Regla de Oro en Pareja", ["Bullpadel Neuron", "Nox AT10 18K Alum"], 0],
  ["tecnica-tactica-reglamento", "psicologia-padel-gestionar-errores-no-forzados", "psicologia en padel como evitar errores no forzados", "Psicología en Pádel: Cómo Cortar una Racha de Errores", ["Nox ML10 Pro Cup", "Bullpadel Ionic Control"], 0],
  ["tecnica-tactica-reglamento", "como-elegir-companero-de-padel-compatible", "como elegir pareja de padel compatible", "Cómo Elegir Compañero de Pádel Complementario en Pista", ["Bullpadel Vertex 04", "Bullpadel Neuron"], 0],
  ["tecnica-tactica-reglamento", "regla-bola-vuelve-sola-campo-contrario", "bola que vuelve sola a tu campo padel regla", "Qué Pasa Si la Bola Vuelve Sola a Tu Campo tras Botar (FIP)", ["Bullpadel Hack 04", "Babolat Technical Viper"], 0],
  ["tecnica-tactica-reglamento", "empunadura-este-oeste-cuando-cambiar-padel", "empuñadura este y oeste en padel cuando usarlas", "Empuñadura Este y Oeste en Pádel: Cuándo Rotar el Agarre", ["Wilson Pro Overgrip", "Babolat Technical Viper"], 0],
  ["tecnica-tactica-reglamento", "ejercicios-mejora-volea-con-cesto-pelotas", "ejercicios de volea en padel con cesto", "6 Ejercicios de Volea con Cesto de Pelotas para Subir Nivel", ["Head Ball Trolley", "Head Padel Pro"], 0],
  ["tecnica-tactica-reglamento", "como-leer-armado-rival-anticipar-golpe", "como anticipar golpe rival en padel", "Cómo Leer el Armado del Rival y Anticipar Globo o Bajada", ["Asics Solution Speed FF 3 Padel", "Bullpadel Neuron"], 0],

  // ---------- C8: entrenamiento-lesiones-mantenimiento (30 INFO, 5 Day-1) ----------
  ["entrenamiento-lesiones-mantenimiento", "epicondilitis-codo-tenista-padel-rehabilitacion", "epicondilitis codo de tenista en padel ejercicios", "Epicondilitis en Pádel: Causas, Ejercicios Excéntricos y Vuelta", ["TheraBand FlexBar Verde", "Royal Padel M27 Poly"], 1],
  ["entrenamiento-lesiones-mantenimiento", "calentamiento-10-minutos-antes-jugar-padel", "calentamiento antes de jugar al padel rutina", "Calentamiento de 10 Minutos Antes de Jugar al Pádel", ["TheraBand Set Resistencia", "Asics Gel-Resolution 9 Padel"], 1],
  ["entrenamiento-lesiones-mantenimiento", "como-limpiar-pala-padel-mate-brillo-rugoso", "como limpiar una pala de padel sin danarla", "Cómo Limpiar tu Pala de Pádel (Mate, Brillo y Rugoso Arena)", ["Bullpadel Vertex 04", "Nox AT10 18K Alum"], 1],
  ["entrenamiento-lesiones-mantenimiento", "grieta-pintura-vs-fisura-carbono-pala-reparar", "diferencia grieta pintura y rotura carbono pala padel", "Grieta en la Pintura vs Fisura en el Carbono: ¿Se Puede Reparar?", ["Protector Transparente Rugoso Bullpadel", "Bullpadel Vertex 04"], 1],
  ["entrenamiento-lesiones-mantenimiento", "dolor-hombro-manguito-rotador-padel-prevencion", "dolor de hombro manguito rotador al jugar padel", "Dolor de Hombro y Manguito Rotador en Pádel: Prevención Real", ["TheraBand Set Resistencia", "Head Zephyr UL"], 1],
  ["entrenamiento-lesiones-mantenimiento", "epitrocleitis-dolor-interno-codo-padel", "epitrocleitis codo golfista en padel", "Epitrocleítis (Cara Interna del Codo) en Jugadores de Pádel", ["TheraBand FlexBar Verde", "Floky No Strain Sleeve"], 0],
  ["entrenamiento-lesiones-mantenimiento", "lesiones-muneca-tendinitis-cubital-padel", "dolor de muneca al jugar al padel causas", "Dolor de Muñeca y Tendinitis Cubital en Pádel: Cómo Evitarlo", ["Hesacore Tour Grip Bullpadel", "Wilson Pro Overgrip"], 0],
  ["entrenamiento-lesiones-mantenimiento", "lumbalgia-dolor-espalda-baja-remate-padel", "dolor de espalda baja lumbalgia jugando padel", "Lumbalgia en Pádel: Por Qué Duele al Rematar y Cómo Corregirlo", ["Foam Roller TriggerPoint", "Asics Gel-Resolution 9 Padel"], 0],
  ["entrenamiento-lesiones-mantenimiento", "estiramientos-despues-de-jugar-padel-rutina", "estiramientos despues de jugar al padel", "Rutina de Estiramientos y Descarga Post-Partido de Pádel", ["Foam Roller TriggerPoint", "Theragun Relief"], 0],
  ["entrenamiento-lesiones-mantenimiento", "entrenamiento-gimnasio-fuerza-core-padel", "rutina gimnasio entrenamiento fisico para padel", "Entrenamiento de Fuerza y Core en Gimnasio para Pádel", ["TheraBand Set Resistencia", "Foam Roller TriggerPoint"], 0],
  ["entrenamiento-lesiones-mantenimiento", "que-comer-beber-antes-durante-partido-padel", "que comer antes y durante un partido de padel", "Qué Comer y Beber Antes, Durante y Después de un Torneo", ["226ERS Hydrazero", "SiS Hydro Tablets"], 0],
  ["entrenamiento-lesiones-mantenimiento", "cuantas-calorias-quema-partido-padel-90-minutos", "cuantas calorias se queman jugando al padel", "Cuántas Calorías Se Queman en un Partido de Pádel de 90 Min", ["Garmin Forerunner 165", "226ERS Hydrazero"], 0],
  ["entrenamiento-lesiones-mantenimiento", "como-recuperar-rugoso-pala-padel-legalidad", "como recuperar rugoso pala padel spray laca", "Recuperar el Rugoso de una Pala: Qué Funciona y Qué Es Ilegal", ["Bullpadel Vertex 04", "Head Pro Spin Strips"], 0],
  ["entrenamiento-lesiones-mantenimiento", "por-que-suena-arena-suelta-dentro-pala-padel", "ruido dentro de la pala de padel resina suelta", "Sonido Dentro de la Pala de Pádel: ¿Resina Suelta o Rotura?", ["Nox ML10 Pro Cup", "Bullpadel Ionic Control"], 0],
  ["entrenamiento-lesiones-mantenimiento", "se-puede-jugar-padel-lloviendo-cuidar-pala", "se puede jugar al padel con lluvia dano pala", "¿Qué Pasa Si Juegas al Pádel con Lluvia? Daños en Goma EVA", ["Bullpadel Vertex BPP", "Tourna Grip Original XL"], 0],
  ["entrenamiento-lesiones-mantenimiento", "como-secar-pala-padel-mojada-humedad", "como secar una pala de padel mojada", "Cómo Secar Correctamente una Pala de Pádel Mojada sin Estropearla", ["Bullpadel Vertex BPP", "Nox AT10 Competition XL"], 0],
  ["entrenamiento-lesiones-mantenimiento", "ejercicios-preventivos-hombro-bandas-elasticas", "ejercicios con bandas elasticas para hombro padel", "5 Ejercicios con Bandas Elásticas para Blindar tu Hombro", ["TheraBand Set Resistencia", "Fit Simplify Bandas"], 0],
  ["entrenamiento-lesiones-mantenimiento", "descarga-muscular-pistola-masaje-padel-zonas", "como usar pistola de masaje despues de jugar padel", "Cómo Usar la Pistola de Masaje en Gemelos y Antebrazo", ["Theragun Relief", "Bob and Brad Q2 Mini"], 0],
  ["entrenamiento-lesiones-mantenimiento", "calambres-musculares-partidos-padel-verano", "como evitar calambres jugando al padel en verano", "Calambres en Partidos de Pádel con Calor: Sodio y Prevención", ["226ERS Hydrazero", "Crown Sport Nutrition Isodrink"], 0],
  ["entrenamiento-lesiones-mantenimiento", "cuantos-partidos-padel-semana-sin-sobrecarga", "cuantos dias a la semana jugar al padel sin lesionarse", "Cuántos Partidos de Pádel Jugar por Semana sin Sobreentrenar", ["Garmin Forerunner 165", "Theragun Relief"], 0],
  ["entrenamiento-lesiones-mantenimiento", "ejercicios-agilidad-reaccion-piernas-padel", "ejercicios de agilidad y velocidad de reaccion padel", "Ejercicios de Agilidad y Velocidad de Reacción para Pádel", ["Escalera Agilidad Pro", "Asics Solution Speed FF 3 Padel"], 0],
  ["entrenamiento-lesiones-mantenimiento", "sindrome-tunel-carpiano-hormigueo-mano-padel", "hormigueo en la mano jugando al padel causas", "Hormigueo en la Mano al Jugar al Pádel: Agarre y Prevención", ["Hesacore Tour Grip Bullpadel", "ShockOut Dual Pro Grip"], 0],
  ["entrenamiento-lesiones-mantenimiento", "como-pesar-medir-pala-padel-exactitud-casa", "como pesar tu pala de padel correctamente en casa", "Cómo Pesar y Medir tu Pala de Pádel con Exactitud en Casa", ["Etekcity Báscula 1g", "Ozeri Pronto Digital"], 0],
  ["entrenamiento-lesiones-mantenimiento", "cuanto-cuesta-reparar-pala-padel-carbono", "cuanto cuesta reparar una pala de padel rota", "Cuánto Cuesta Reparar una Pala de Pádel y Cuándo Conviene", ["Bullpadel Vertex 04", "Nox AT10 18K Alum"], 0],
  ["entrenamiento-lesiones-mantenimiento", "beneficios-salud-jugar-padel-mayores-40", "beneficios de jugar al padel despues de los 40 anos", "Beneficios y Precauciones del Pádel a Partir de los 40 Años", ["Royal Padel M27 Poly", "Nox AT10 Lux"], 0],
  ["entrenamiento-lesiones-mantenimiento", "como-quitar-manchas-pelota-caras-pala-padel", "como quitar manchas amarillas pelota pala padel", "Cómo Quitar las Manchas de Fieltro Amarillo de tu Pala", ["Bullpadel Vertex 04", "Nox ML10 Pro Cup"], 0],
  ["entrenamiento-lesiones-mantenimiento", "diferencia-tapon-cuello-pala-grieta-suelta", "tapon suelto pala de padel como arreglarlo", "Tapón Suelto o Ruido en el Puño de la Pala: Cómo Solucionarlo", ["Bullpadel Custom Weight Grip", "Wilson Pro Overgrip"], 0],
  ["entrenamiento-lesiones-mantenimiento", "respiracion-recuperacion-entre-puntos-padel", "como recuperar pulsaciones entre puntos padel", "Control de Pulsaciones y Respiración Entre Puntos en Pádel", ["Garmin Forerunner 165", "226ERS Hydrazero"], 0],
  ["entrenamiento-lesiones-mantenimiento", "movilidad-cadera-tobillo-defensa-baja-padel", "ejercicios movilidad cadera y tobillo para padel", "Movilidad de Cadera y Tobillo para Defender Bolas Bajas", ["Foam Roller TriggerPoint", "Asics Gel-Resolution 9 Padel"], 0],
  ["entrenamiento-lesiones-mantenimiento", "como-elegir-fisioterapeuta-vuelta-tras-lesion-padel", "cuando volver a jugar al padel tras una lesion", "Guía Progresiva para Volver a la Pista tras una Lesión", ["Royal Padel M27 Poly", "TheraBand FlexBar Verde"], 0],
];

function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function makeMetaDescription(type, subtype, title, models) {
  const mStr = models.slice(0, 3).join(", ");
  if (type === "transactional") {
    if (subtype === "single-product") {
      return `Análisis real de ${models[0]}: peso, balance, goma, pros y contras en pista, comparativa con ${models.slice(1, 3).join(" y ")} y precios en Amazon España y Latam.`;
    }
    if (subtype === "vs-comparison") {
      return `Comparativa cara a cara ${models.join(" vs ")}: tabla técnica de peso, tacto, potencia, control y cuál comprar en Amazon España y Latinoamérica.`;
    }
    if (subtype === "brand") {
      return `Guía completa con los mejores modelos de ${title.replace(/^Mejores /, "").split(":")[0]}: ${mStr}, tabla comparativa y cuál elegir según tu nivel en Amazon.`;
    }
    return `Comparativa actualizada: ${title.split(":")[0]}. Analizamos ${mStr} por peso real, balance, durabilidad y relación calidad-precio en Amazon ES y US.`;
  }
  return `Guía técnica verificada sobre ${title.split(":")[0].toLowerCase()}: explicación paso a paso, errores habituales, tabla práctica y equipamiento recomendado para pádel.`;
}

function buildPlan() {
  const allRaw = [];

  for (const [cluster, subtype, slug, primaryKeyword, title, models, visualBrief, day1Priority] of TX_SPECS) {
    allRaw.push({
      type: "transactional",
      transactionalSubtype: subtype,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        `${primaryKeyword} amazon`,
        `${models[0]} opiniones`,
        `comparativa ${models.slice(0, 2).join(" y ")}`.toLowerCase(),
      ],
      searchIntentSummary: `Intención comercial (${subtype}) para posicionar ${primaryKeyword} con modelos reales en Amazon España y USA/Latam.`,
      title,
      metaDescription: makeMetaDescription("transactional", subtype, title, models).slice(0, 158),
      amazonBrandsModels: models,
      minWords: 1100,
      targetWords: "1200-1800",
      requiresImage: day1Priority === 2,
      uniqueVisualBrief: visualBrief || null,
      isDay1: day1Priority >= 1,
    });
  }

  for (const [cluster, slug, primaryKeyword, title, models, day1Flag] of INFO_SPECS) {
    allRaw.push({
      type: "informational",
      transactionalSubtype: null,
      cluster,
      slug,
      primaryKeyword,
      secondaryKeywords: [
        `${primaryKeyword} padel`,
        `guia ${primaryKeyword}`,
        `${models[0]} recomendado`.toLowerCase(),
      ],
      searchIntentSummary: `Intención informativa basada en Google Trends para resolver ${primaryKeyword} con rigor técnico de pádel.`,
      title,
      metaDescription: makeMetaDescription("informational", null, title, models).slice(0, 158),
      amazonBrandsModels: models,
      minWords: 850,
      targetWords: "900-1300",
      requiresImage: false,
      uniqueVisualBrief: null,
      isDay1: day1Flag === 1,
    });
  }

  // Split Day-1 (68) and Vault (272)
  const day1 = allRaw.filter((x) => x.isDay1);
  const vault = allRaw.filter((x) => !x.isDay1);

  if (day1.length !== 68 || vault.length !== 272) {
    throw new Error(`Expected 68 Day-1 and 272 Vault, got ${day1.length} and ${vault.length}`);
  }

  // Build exact 120-day schedule: 4 cycles of 30 days = 68 items per 30 days
  // Within each 30-day cycle: 8 evenly spaced days have 3 items (24), 22 days have 2 items (44) => 68/cycle
  const dailyCapacities = [];
  const tripleOffsets = new Set([1, 5, 9, 13, 17, 21, 25, 29]); // 8 days per 30-day cycle
  for (let cycle = 0; cycle < 4; cycle++) {
    for (let d = 1; d <= 30; d++) {
      dailyCapacities.push({
        date: addDays(LAUNCH_DATE, cycle * 30 + d),
        cap: tripleOffsets.has(d) ? 3 : 2,
        usedClusters: new Set(),
        items: [],
      });
    }
  }

  // Group vault items by cluster, alternating TX and INFO inside each cluster queue
  const clustersOrder = [
    "palas-polivalentes-calidad-precio",
    "palas-control-punto-dulce",
    "zapatillas-calzado-padel",
    "palas-potencia-ataque",
    "pelotas-presurizadores-paleteros",
    "grips-protectores-accesorios",
    "tecnica-tactica-reglamento",
    "entrenamiento-lesiones-mantenimiento",
  ];

  const byCluster = new Map();
  for (const c of clustersOrder) {
    const tx = vault.filter((v) => v.cluster === c && v.type === "transactional");
    const info = vault.filter((v) => v.cluster === c && v.type === "informational");
    const interleaved = [];
    while (tx.length || info.length) {
      if (tx.length) interleaved.push(tx.shift());
      if (info.length) interleaved.push(info.shift());
    }
    byCluster.set(c, interleaved);
  }

  // Assign items to 120 days greedily prioritizing clusters with most remaining items and avoiding same-cluster collision on same day
  for (const slot of dailyCapacities) {
    for (let k = 0; k < slot.cap; k++) {
      const candidates = clustersOrder
        .filter((c) => (byCluster.get(c)?.length || 0) > 0 && !slot.usedClusters.has(c))
        .sort((a, b) => (byCluster.get(b)?.length || 0) - (byCluster.get(a)?.length || 0));

      if (candidates.length === 0) {
        throw new Error(`Scheduling collision on ${slot.date}`);
      }

      // Alternate preferred type if possible
      const chosenCluster = candidates[0];
      const item = byCluster.get(chosenCluster).shift();
      slot.usedClusters.add(chosenCluster);
      item.seoStatus = "vault";
      item.releaseAt = slot.date;
      slot.items.push(item);
    }
  }

  // Assemble final ordered array: Day-1 (20 images first, then remaining 48 Day-1), then chronological Vault
  day1.forEach((it) => {
    it.seoStatus = "indexed";
    it.releaseAt = LAUNCH_DATE;
  });
  day1.sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return a.cluster.localeCompare(b.cluster);
  });

  const orderedVault = dailyCapacities.flatMap((s) => s.items);
  const finalList = [...day1, ...orderedVault];

  // Assign safe relatedClusterSlugs (strictly releaseAt <= own releaseAt!)
  const day1ByCluster = new Map();
  for (const c of clustersOrder) {
    day1ByCluster.set(
      c,
      day1.filter((d) => d.cluster === c).map((d) => d.slug)
    );
  }

  const output = finalList.map((it, idx) => {
    const eligibleSameCluster = finalList
      .filter((o) => o.slug !== it.slug && o.cluster === it.cluster && o.releaseAt <= it.releaseAt)
      .map((o) => o.slug);
    const eligibleGlobalDay1 = day1
      .filter((o) => o.slug !== it.slug)
      .map((o) => o.slug);

    const rel = [];
    for (const s of eligibleSameCluster) {
      if (!rel.includes(s)) rel.push(s);
      if (rel.length >= 4) break;
    }
    for (const s of eligibleGlobalDay1) {
      if (!rel.includes(s)) rel.push(s);
      if (rel.length >= 4) break;
    }

    return {
      id: idx + 1,
      type: it.type,
      transactionalSubtype: it.transactionalSubtype,
      cluster: it.cluster,
      slug: it.slug,
      primaryKeyword: it.primaryKeyword,
      secondaryKeywords: it.secondaryKeywords,
      searchIntentSummary: it.searchIntentSummary,
      title: it.title,
      metaDescription: it.metaDescription,
      relatedClusterSlugs: rel,
      amazonBrandsModels: it.amazonBrandsModels,
      minWords: it.minWords,
      targetWords: it.targetWords,
      requiresImage: it.requiresImage,
      uniqueVisualBrief: it.uniqueVisualBrief,
      seoStatus: it.seoStatus,
      releaseAt: it.releaseAt,
      status: "pending",
    };
  });

  fs.mkdirSync(path.dirname(PLAN_PATH), { recursive: true });
  const lines = [
    "[",
    ...output.map((obj, i) => `  ${JSON.stringify(obj)}${i < output.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
  console.log(`Generated ${output.length} entries in data/seo-plan.json`);
  console.log("TX subtypes:", stCount);
}

buildPlan();
