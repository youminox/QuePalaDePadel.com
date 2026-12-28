"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const FILM_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063446_68ccfd5d-9635-4181-b37a-ae3913d6ea50.mp4";

const STILLS: Array<{ frame: number; url: string }> = [
  {
    frame: 0,
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063028_cde83321-6f22-4294-b90f-82648cc8ccf8_min.webp",
  },
  {
    frame: 121,
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063121_9820d9ed-f58a-436f-a516-14f60dab80fe_min.webp",
  },
  {
    frame: 183,
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063120_472f37d8-4676-4b47-92c5-c2ea2a90af2f_min.webp",
  },
  {
    frame: 264,
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063120_3c689b1f-7eda-444d-980d-f3218b484a0c_min.webp",
  },
  {
    frame: 360,
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063028_51cd073d-8a98-4824-86e3-5b2390afe7b8_min.webp",
  },
];

// Exact 361-frame 6-digit hex sky palette for mobile uncropped rendering
const SKY_HEX =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TOTAL_FRAMES = 361;
const FPS = 24;

type Pt = [number, number];

function clamp(v: number, lo = 0, hi = 1): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneCurve(pts: Pt[]): (x: number) => number {
  const n = pts.length;
  const d: number[] = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    d[i] = (pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]);
  }
  const m: number[] = new Array(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }
  return (x: number) => {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    let i = 0;
    while (i < n - 2 && x > pts[i + 1][0]) i++;
    const h = pts[i + 1][0] - pts[i][0];
    const t = (x - pts[i][0]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * pts[i][1] + h10 * h * m[i] + h01 * pts[i + 1][1] + h11 * h * m[i + 1];
  };
}

const scrollToFilmTime = makeMonotoneCurve([
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
]);

const mobileZoom = makeMonotoneCurve([
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
]);

const mobilePan = makeMonotoneCurve([
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
]);

const OVERLAY_TIMINGS: Array<{ id: string; t: [number, number, number, number] }> = [
  { id: "s0", t: [-1, -0.5, 0.3, 0.55] },
  { id: "s1", t: [1.4, 1.65, 2.05, 2.25] },
  { id: "s2", t: [2.85, 3.1, 3.55, 3.75] },
  { id: "s3", t: [4.2, 4.32, 4.55, 4.68] },
  { id: "s4", t: [5.15, 5.5, 9, 10] },
];

function getSkyColor(frameIdx: number): string {
  const i = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIdx));
  return `#${SKY_HEX.slice(i * 6, i * 6 + 6) || "e4d9d4"}`;
}

interface RavelPadelScrollFilmProps {
  potenciaImg: string;
  controlImg: string;
}

export default function RavelPadelScrollFilm({
  potenciaImg,
  controlImg,
}: RavelPadelScrollFilmProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railBallRef = useRef<SVGSVGElement | null>(null);
  const arquetiposRef = useRef<HTMLElement | null>(null);
  const yarnSvgRef = useRef<SVGSVGElement | null>(null);
  const yarnPathRef = useRef<SVGPathElement | null>(null);
  const photo1Ref = useRef<HTMLImageElement | null>(null);
  const photo2Ref = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames: Array<HTMLImageElement | null> = new Array(TOTAL_FRAMES).fill(null);
    const isFilmFrame: boolean[] = new Array(TOTAL_FRAMES).fill(false);
    const objectUrls: string[] = [];

    let dirty = true;
    let disposed = false;
    let stageHeight = window.innerHeight || 800;
    let canvasW = 0;
    let canvasH = 0;
    let isMobile = false;
    let sectionTop = 0;
    let sectionHeight = 1;
    let pathLen = 0;
    let railHeight = 220;

    // Load 5 instant stills first so page renders immediately from frame 0
    STILLS.forEach(({ frame, url }) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        if (!isFilmFrame[frame]) {
          frames[frame] = img;
          dirty = true;
        }
      };
      img.src = url;
    });

    function findNearestFrame(target: number): HTMLImageElement | null {
      const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, target));
      if (frames[idx]) return frames[idx];
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (idx - d >= 0 && frames[idx - d]) return frames[idx - d];
        if (idx + d < TOTAL_FRAMES && frames[idx + d]) return frames[idx + d];
      }
      return null;
    }

    function layout() {
      if (!canvas || !stage) return;
      stageHeight = stage.clientHeight || window.innerHeight || 800;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      isMobile = vw <= 760 || vh > vw;

      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      canvasW = Math.max(1, Math.round(stage.clientWidth * dpr));
      canvasH = Math.max(1, Math.round(stageHeight * dpr));
      canvas.width = canvasW;
      canvas.height = canvasH;

      if (railRef.current) {
        railHeight = railRef.current.clientHeight || Math.round(vh * (isMobile ? 0.26 : 0.34));
      }

      // Measure section#arquetipos & rebuild self-drawing trajectory SVG path
      const sec = arquetiposRef.current;
      const svg = yarnSvgRef.current;
      const pathEl = yarnPathRef.current;
      if (sec && svg && pathEl) {
        const secRect = sec.getBoundingClientRect();
        sectionTop = secRect.top + window.scrollY;
        sectionHeight = Math.max(1, sec.offsetHeight);
        const W = sec.clientWidth;
        const H = sec.offsetHeight;
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

        const startX = isMobile ? W - 9 : W - 26;
        const pts: Pt[] = [[startX, 0]];

        const addPhotoCenter = (img: HTMLImageElement | null) => {
          if (!img) return;
          const r = img.getBoundingClientRect();
          const cx = r.left - secRect.left + r.width / 2;
          const cy = r.top - secRect.top + r.height / 2;
          if (isMobile) {
            pts.push([W - 9, Math.max(40, cy - r.height * 0.45)]);
            pts.push([cx, cy]);
            pts.push([W - 9, Math.min(H - 20, cy + r.height * 0.55)]);
          } else {
            pts.push([cx, cy]);
          }
        };

        addPhotoCenter(photo1Ref.current);
        addPhotoCenter(photo2Ref.current);
        pts.push([isMobile ? W - 9 : W * 0.5, H]);

        let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = pts[i - 1];
          const [x1, y1] = pts[i];
          const m = (y1 - y0) * 0.55;
          d += ` C ${x0.toFixed(1)} ${(y0 + m).toFixed(1)}, ${x1.toFixed(1)} ${(y1 - m).toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
        }
        pathEl.setAttribute("d", d);
        pathEl.setAttribute("stroke-width", String(Math.max(5, W * 0.0065)));
        pathLen = pathEl.getTotalLength();
        pathEl.style.strokeDasharray = `${pathLen}`;
        if (reducedMotion) {
          pathEl.style.strokeDashoffset = "0";
        }
      }

      dirty = true;
    }

    function drawFrame(s: number) {
      if (!ctx) return;
      let t: number;
      let frameIdx: number;

      if (reducedMotion) {
        if (s < 0.9) frameIdx = 0;
        else if (s < 2.5) frameIdx = 121;
        else if (s < 4) frameIdx = 183;
        else if (s < 5) frameIdx = 264;
        else frameIdx = 360;
        t = frameIdx / FPS;
      } else {
        t = scrollToFilmTime(clamp(s, 0, 6));
        frameIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(t * FPS)));
      }

      const img = findNearestFrame(frameIdx);
      if (!img) {
        ctx.fillStyle = "#e0d4ce";
        ctx.fillRect(0, 0, canvasW, canvasH);
        return;
      }

      if (isMobile) {
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, canvasW, canvasH);

        const z = mobileZoom(t);
        const p = mobilePan(t);
        const drawW = canvasW / z;
        const aspect = (img.naturalHeight || 1080) / (img.naturalWidth || 1920);
        const drawH = drawW * aspect;
        const x = clamp(canvasW / 2 - p * drawW, canvasW - drawW, 0);
        const y = canvasH - drawH;
        ctx.drawImage(img, x, y, drawW, drawH);

        const gradH = drawH * 0.13;
        const g = ctx.createLinearGradient(0, y, 0, y + gradH);
        g.addColorStop(0, sky);
        g.addColorStop(1, `${sky}00`);
        ctx.fillStyle = g;
        ctx.fillRect(0, y - 1, canvasW, gradH + 2);
      } else {
        const iw = img.naturalWidth || 1920;
        const ih = img.naturalHeight || 1080;
        const scale = Math.max(canvasW / iw, canvasH / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (canvasW - dw) / 2;
        const dy = (canvasH - dh) / 2;
        ctx.fillStyle = "#e0d4ce";
        ctx.fillRect(0, 0, canvasW, canvasH);
        ctx.drawImage(img, dx, dy, dw, dh);
      }
    }

    function updateOverlays(s: number) {
      for (const { id, t } of OVERLAY_TIMINGS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = t;
        const visible = s >= inFrom && s <= outTo;
        el.classList.toggle("on", visible);
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(s, inFrom + gap, inTo + gap));
          const b = seg(s, outFrom, outTo);
          const pct = ((1 - a) - b * b) * 112;
          span.style.transform = `translate3d(0, ${pct.toFixed(2)}%, 0)`;
        });

        const faders = el.querySelectorAll<HTMLElement>("[data-fade]");
        faders.forEach((fader) => {
          const a = easeOutCubic(seg(s, inFrom, inTo));
          const b = seg(s, outFrom, outTo);
          fader.style.opacity = String(clamp(a * (1 - b), 0, 1));
        });
      }
    }

    // Background video frame capture (skipped for reducedMotion or unsupported browsers)
    let hiddenVideo: HTMLVideoElement | null = null;
    const canCapture =
      !reducedMotion &&
      typeof HTMLVideoElement !== "undefined" &&
      "requestVideoFrameCallback" in HTMLVideoElement.prototype;

    if (canCapture) {
      const vid = document.createElement("video");
      hiddenVideo = vid;
      vid.muted = true;
      vid.playsInline = true;
      vid.crossOrigin = "anonymous";
      vid.preload = "auto";
      vid.src = FILM_URL;
      vid.setAttribute("aria-hidden", "true");
      Object.assign(vid.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "2px",
        height: "2px",
        opacity: "0.01",
        pointerEvents: "none",
        zIndex: "-1",
      });
      document.body.appendChild(vid);

      const capW = window.innerWidth <= 760 ? 1120 : 1600;
      const capH = window.innerWidth <= 760 ? 630 : 900;
      const off = document.createElement("canvas");
      off.width = capW;
      off.height = capH;
      const octx = off.getContext("2d", { alpha: false });
      let caughtCount = 0;
      let pass = 1;

      const onVisibility = () => {
        if (!hiddenVideo) return;
        if (document.hidden) hiddenVideo.pause();
        else hiddenVideo.play().catch(() => {});
      };
      document.addEventListener("visibilitychange", onVisibility);

      const cleanupVideo = () => {
        document.removeEventListener("visibilitychange", onVisibility);
        if (hiddenVideo) {
          hiddenVideo.pause();
          hiddenVideo.removeAttribute("src");
          hiddenVideo.load();
          hiddenVideo.remove();
          hiddenVideo = null;
        }
      };

      const onVideoFrame = (_now: number, meta: { mediaTime: number }) => {
        if (disposed || !hiddenVideo || !octx) return;
        const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(meta.mediaTime * FPS)));
        if (!isFilmFrame[idx]) {
          octx.drawImage(hiddenVideo, 0, 0, capW, capH);
          isFilmFrame[idx] = true;
          caughtCount++;
          off.toBlob(
            (blob) => {
              if (!blob || disposed) return;
              const objUrl = URL.createObjectURL(blob);
              objectUrls.push(objUrl);
              const img = new Image();
              img.onload = () => {
                if (disposed) return;
                frames[idx] = img;
                dirty = true;
              };
              img.src = objUrl;
            },
            "image/jpeg",
            0.86
          );
        }
        if (hiddenVideo && !hiddenVideo.ended) {
          (hiddenVideo as HTMLVideoElement & {
            requestVideoFrameCallback: (cb: typeof onVideoFrame) => number;
          }).requestVideoFrameCallback(onVideoFrame);
        }
      };

      vid.addEventListener("ended", () => {
        if (disposed) return;
        if (caughtCount / TOTAL_FRAMES < 0.93 && pass < 2) {
          pass++;
          vid.currentTime = 0;
          vid.play().catch(() => {});
          (vid as HTMLVideoElement & {
            requestVideoFrameCallback: (cb: typeof onVideoFrame) => number;
          }).requestVideoFrameCallback(onVideoFrame);
        } else {
          cleanupVideo();
        }
      });

      vid.addEventListener("error", cleanupVideo);

      (vid as HTMLVideoElement & {
        requestVideoFrameCallback: (cb: typeof onVideoFrame) => number;
      }).requestVideoFrameCallback(onVideoFrame);
      vid.play().catch(() => {});
    }

    // Smooth in-page hash link handler per Ravel spec
    const onClickHash = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      const dist = Math.abs(el.getBoundingClientRect().top);
      const behavior: ScrollBehavior =
        reducedMotion || dist > stageHeight * 3 ? "auto" : "smooth";
      const block: ScrollLogicalPosition = el.classList.contains("ravel-row") ? "center" : "start";
      el.scrollIntoView({ behavior, block });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClickHash);

    // Layout measurements
    layout();
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout);
    if (document.fonts?.ready) {
      document.fonts.ready.then(layout);
    }

    // Single rAF loop handling film, overlays, rail ball & self-drawing thread
    let s = window.scrollY / Math.max(1, stageHeight);
    let lastT = performance.now();
    let lastDrawnS = -1;
    let rafId = 0;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.1, (now - lastT) / 1000);
      lastT = now;

      const goal = window.scrollY / Math.max(1, stageHeight);
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) s = goal;
        else s += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (dirty || Math.abs(s - lastDrawnS) > 0.0001) {
        if (s <= 7.1 || dirty) {
          drawFrame(s);
          updateOverlays(s);
        }

        // Move rail ball
        if (railRef.current && railBallRef.current) {
          const p = clamp(s / 6, 0, 1);
          railBallRef.current.style.transform = `translate3d(0, ${(p * railHeight).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
          railRef.current.classList.toggle("out", s > 6.3);
        }

        // Reveal self-drawing red thread ahead of reader
        if (yarnPathRef.current && pathLen > 0 && !reducedMotion) {
          const prog = clamp(
            (window.scrollY + window.innerHeight * 0.72 - sectionTop) / sectionHeight,
            0,
            1
          );
          yarnPathRef.current.style.strokeDashoffset = String((pathLen * (1 - prog)).toFixed(1));
        }

        lastDrawnS = s;
        dirty = false;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
      document.removeEventListener("click", onClickHash);
      if (hiddenVideo) {
        hiddenVideo.pause();
        hiddenVideo.remove();
      }
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  return (
    <>
      {/* Fixed right progress rail with rolling ball */}
      <div ref={railRef} className="rail" aria-hidden="true">
        <div className="rail-line" />
        <svg
          ref={railBallRef}
          className="rail-ball"
          viewBox="0 0 24 24"
          width="22"
          height="22"
        >
          <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
          <path d="M4.5 7.5 C9 10 9 14 4.5 16.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
          <path d="M19.5 7.5 C15 10 15 14 19.5 16.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
          <path d="M7.5 3.5 C11 8 13 8 16.5 3.5" fill="none" stroke="#7d070d" strokeWidth="1.1" />
          <path d="M7.5 20.5 C11 16 13 16 16.5 20.5" fill="none" stroke="#7d070d" strokeWidth="1.1" />
          <path d="M3 12 C9 10.5 15 13.5 21 12" fill="none" stroke="#7d070d" strokeWidth="1.1" />
        </svg>
      </div>

      {/* Pinned 700svh scroll-scrubbed film stage */}
      <div id="top">
        <div ref={stageRef} className="stage">
          <canvas
            ref={canvasRef}
            id="film"
            role="img"
            aria-label="Una pelota roja recorre pistas y dunas golpeada con pala hasta revelar la elección perfecta de tu pala de pádel"
          />

          <div className="say on" id="s0">
            <div className="block">
              <h1>
                <span className="ln">
                  <span>Todo empieza</span>
                </span>
                <span className="ln">
                  <span>en un golpe.</span>
                </span>
              </h1>
              <p className="sub">
                <span className="ln">
                  <span>La guía especializada para elegir tu pala de pádel.</span>
                </span>
              </p>
            </div>
          </div>

          <div className="say" id="s1">
            <div className="block">
              <h2 className="big">
                <span className="ln">
                  <span>Control.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Punto dulce amplio cuando toca defender.</span>
                </span>
              </p>
              <a href="#arquetipo-control" className="more">
                <span className="ln">
                  <span>Ver palas de control</span>
                </span>
              </a>
            </div>
          </div>

          <div className="say" id="s2">
            <div className="block">
              <h2 className="big">
                <span className="ln">
                  <span>Potencia.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Pegada seca sin castigar tu codo.</span>
                </span>
              </p>
            </div>
          </div>

          <div className="say" id="s3">
            <div className="block">
              <p className="wait-word">
                <span className="ln">
                  <span>Espera.</span>
                </span>
              </p>
            </div>
          </div>

          <div className="say" id="s4">
            <h2 className="s4-head">
              <span className="ln">
                <span>Tu</span>
              </span>
              <span className="ln">
                <span>pala.</span>
              </span>
            </h2>
            <p className="sub s4-sub">
              <span className="ln">
                <span>Peso, balance, forma y goma exactos para tu juego.</span>
              </span>
            </p>
            <div className="s4-cta" data-fade>
              <a href="#recomendador" className="btn">
                Encontrar mi pala
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Ravel Self-Drawing Trajectory Section adapted to Padel Archetypes */}
      <section ref={arquetiposRef} id="arquetipos" className="ravel-section">
        <svg ref={yarnSvgRef} id="yarn" aria-hidden="true">
          <path
            ref={yarnPathRef}
            fill="none"
            stroke="#c8101a"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <h2 className="section-head">
          Dos estilos.
          <br />
          Una pala exacta.
        </h2>

        <article id="arquetipo-potencia" className="ravel-row">
          <div className="ravel-row-media">
            <img
              ref={photo1Ref}
              src={potenciaImg}
              alt="Palas de pádel de potencia y diamante en pista exterior"
              width={840}
              height={560}
              loading="lazy"
            />
          </div>
          <div className="ravel-row-copy">
            <h3>La Potencia.</h3>
            <p>
              Formato diamante o lágrima ofensiva, balance medio-alto y carbono 12K/18K para acelerar el remate x3, la víbora y la volea agresiva en red.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link href="/mejores-palas-padel-potencia/" className="btn">
                Ver ranking potencia
              </Link>
              <Link href="/categoria/palas-potencia-ataque/" className="more">
                Explorar ataque
              </Link>
            </div>
          </div>
        </article>

        <article id="arquetipo-control" className="ravel-row flip">
          <div className="ravel-row-media">
            <img
              ref={photo2Ref}
              src={controlImg}
              alt="Palas de pádel de control y punto dulce amplio para proteger el codo"
              width={840}
              height={560}
              loading="lazy"
            />
          </div>
          <div className="ravel-row-copy">
            <h3>El Control.</h3>
            <p>
              Molde redondo, balance bajo y goma EVA Soft o polietileno. Diseñadas para defender globos al cristal, dominar la chiquita y cuidar tu codo partido tras partido.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link href="/mejores-palas-padel-control/" className="btn">
                Ver ranking control
              </Link>
              <Link href="/mejores-palas-padel-epicondilitis-codo/" className="more">
                Palas anti-epicondilitis
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
