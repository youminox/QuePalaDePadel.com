"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatAmazonTimestamp } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  category?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  fetched_at?: string | null;
  live?: boolean;
  country?: "ES" | "US";
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor de pádel de QuePalaDePadel.com. Dime tu nivel, estilo de juego (control, polivalente o potencia), si sufres dolor de codo y tu presupuesto, y te ayudo a elegir la pala o zapatillas ideales en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Qué pala de pádel me recomiendas para nivel intermedio por menos de 130 €?",
  "Tengo epicondilitis: ¿Nox ML10 Pro Cup o Royal Padel M27 Poly?",
  "¿Bullpadel Vertex 04 o Nox AT10 Genius 18K Alum?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qpdp-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onRegionChange);

    try {
      let vid = localStorage.getItem("qpdp_visitor_id");
      if (!vid) {
        vid = `qpdp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qpdp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener("qpdp-region-change", onRegionChange);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: prod.asin || prod.id || "chat-product",
          article_title: prod.title,
          category: prod.category || "chat-recommended-product",
          target_url: prod.url,
          page_url: typeof window !== "undefined" ? window.location.href : "",
        }),
      }).catch(() => {});
    } catch {
      // ignore tracking error
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este momento. Mientras tanto, prueba nuestro Recomendador Interactivo de Palas para ver tu Top 3 ideal según peso, forma y presupuesto.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Puedes usar el Recomendador Interactivo de QuePalaDePadel.com para filtrar palas al instante.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[540px] w-[min(92vw,395px)] flex-col overflow-hidden rounded-3xl border border-[#100d0c]/20 bg-[#f6efe9] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-4 py-3.5 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                🎾 Asesor de Palas IA
              </p>
              <p className="text-[11px] text-[#ece0d8]/75">
                QuePalaDePadel.com · {region === "ES" ? "Amazon España" : "Amazon USA/Latam"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-sm font-black text-white hover:bg-[#c8101a]"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => {
              const products = m.recommended_products || [];
              const liveTimestamp =
                region === "ES"
                  ? products.find((p) => p.live && p.price_display && p.fetched_at)
                      ?.fetched_at
                  : null;
              const formattedTs = formatAmazonTimestamp(liveTimestamp);

              return (
                <div key={i} className="space-y-2">
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "ml-auto bg-[#c8101a] text-white"
                        : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pr-2">
                      {products.map((prod, pIdx) => {
                        const imgKey = `${i}-${pIdx}-${prod.asin || prod.title}`;
                        const showLiveES = Boolean(
                          region === "ES" &&
                            prod.country === "ES" &&
                            prod.live === true &&
                            prod.price_display
                        );
                        const showImg = Boolean(
                          prod.image_url && !brokenImages[imgKey]
                        );

                        return (
                          <div
                            key={imgKey}
                            className="flex items-center gap-3 rounded-2xl border border-[#100d0c]/12 bg-white p-2.5 shadow-xs"
                          >
                            {showImg && (
                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1"
                              >
                                <img
                                  src={prod.image_url!}
                                  alt={prod.title}
                                  loading="lazy"
                                  onError={() =>
                                    setBrokenImages((prev) => ({
                                      ...prev,
                                      [imgKey]: true,
                                    }))
                                  }
                                  className="max-h-full max-w-full object-contain"
                                />
                              </a>
                            )}

                            <div className="min-w-0 flex-1">
                              {prod.badge && (
                                <span className="inline-flex rounded-full bg-[#ece0d8] px-2 py-0.5 text-[10px] font-black uppercase text-[#100d0c]">
                                  {prod.badge}
                                </span>
                              )}
                              <p className="mt-0.5 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                {prod.title}
                              </p>

                              {showLiveES && (
                                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                  <span className="text-sm font-black text-[#100d0c]">
                                    {prod.price_display}
                                  </span>
                                  {prod.list_price_display &&
                                    prod.list_price_display !==
                                      prod.price_display && (
                                      <span className="text-[11px] text-[#5b504a] line-through">
                                        {prod.list_price_display}
                                      </span>
                                    )}
                                  {typeof prod.savings_percentage === "number" &&
                                    prod.savings_percentage > 0 && (
                                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[10px] font-black text-white">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                  {prod.in_stock && (
                                    <span className="text-[10px] font-black text-emerald-800">
                                      ✓ En stock
                                    </span>
                                  )}
                                  {prod.is_out_of_stock && (
                                    <span className="text-[10px] font-black text-amber-800">
                                      Sin stock
                                    </span>
                                  )}
                                </div>
                              )}

                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
                              >
                                <span>
                                  {showLiveES
                                    ? "Ver en Amazon.es →"
                                    : region === "ES"
                                      ? "Ver precio en Amazon.es →"
                                      : "Ver en Amazon →"}
                                </span>
                              </a>
                            </div>
                          </div>
                        );
                      })}

                      {formattedTs && (
                        <p className="px-1 text-[10px] text-[#5b504a]">
                          Precio Amazon.es actualizado el {formattedTs}. Sujeto a cambios.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="max-w-[75%] rounded-2xl border border-[#100d0c]/10 bg-white px-3.5 py-2.5 text-xs text-[#5b504a]">
                Analizando tu perfil de juego...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-white/70 px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-[#ece0d8]/60 px-2.5 py-1 text-left text-[11px] font-semibold text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre palas, peso, lesiones..."
              className="flex-1 rounded-full border border-[#100d0c]/20 bg-[#f6efe9] px-3.5 py-2 text-xs text-[#100d0c] outline-none focus:border-[#c8101a]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white disabled:opacity-40 hover:bg-[#a90c15]"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#100d0c] px-5 py-3.5 text-sm font-black text-white shadow-xl transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a]"
        >
          <span>🎾</span>
          <span>¿Qué pala elijo?</span>
        </button>
      )}
    </div>
  );
}
