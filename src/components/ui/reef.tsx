"use client";

import { useEffect, useRef } from "react";

const SIDE = 6;
const PITCH = 8;

type Pixel = {
  x: number;
  y: number;
  color: string;
  brightness: number;
  phase: number;
  rate: number;
};

// Sample a set of elliptical bands on a uniform grid. All coordinates are
// CSS pixels. Only the number of complete squares changes with screen size.
function compose(width: number, height: number) {
  const pixels: Pixel[] = [];
  const cols = Math.floor((width + PITCH - SIDE) / PITCH);
  const rows = Math.floor((height + PITCH - SIDE) / PITCH);
  const left = Math.floor((width - (cols - 1) * PITCH - SIDE) / 2);
  const top = Math.floor((height - (rows - 1) * PITCH - SIDE) / 2);
  const narrow = width < 768;
  const band = (d: number) => Math.exp(-d*d);
  let seed = 709;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const u = (2*i + 1) / cols - 1;
      const v = (2*j + 1) / rows - 1;
      const fade = Math.min(1, Math.abs(u)*1.12) ** (narrow ? 3.4 : 1.65);
      const r = Math.hypot(u, v * (narrow ? .82 : .5)) + .075*u*v;
      const light = band((r-.93)/.07) + .7*band((r-1.07)/.038)
        + .45*band((r-.804)/.026) + .25*band((r-.755)/.015);
      const ink = .035 + .9*fade*(.10 + light*.84 + random()*.15);
      const tint = .5 + .5*Math.cos(12*r + 2*v + 2*u);
      pixels.push({
        x: left + i*PITCH,
        y: top + j*PITCH,
        color: tint < .23 ? "#2442ff" : tint < .55 ? "#166aff" : tint < .8 ? "#1188ff" : "#00b5ed",
        brightness: Math.min(.96, ink)*(.65 + .35*random()),
        phase: random()*Math.PI*2,
        rate: .0014 + random()*.0017,
      });
    }
  }
  return pixels;
}

export function Reef() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pixels: Pixel[] = [];
    let visible = false;
    let timer = 0;

    function paint() {
      if (!ctx || !el || !visible || document.hidden) return;
      const still = reduced.matches;
      const now = performance.now();
      ctx.clearRect(0, 0, el.width, el.height);
      for (const p of pixels) {
        // Each square keeps its original geometry and hue for every frame.
        const glow = still ? 1 : .77 + .53 * ((1 + Math.sin(now*p.rate + p.phase))/2) ** 2;
        ctx.globalAlpha = Math.min(1, p.brightness * glow);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, SIDE, SIDE);
      }
      if (!still) timer = window.setTimeout(paint, 80);
    }

    function refresh() {
      window.clearTimeout(timer);
      paint();
    }

    const resize = new ResizeObserver(() => {
      el.width = el.clientWidth;
      el.height = el.clientHeight;
      pixels = compose(el.width, el.height);
      refresh();
    });
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    resize.observe(el);
    viewport.observe(el);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      resize.disconnect();
      viewport.disconnect();
      window.clearTimeout(timer);
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return <canvas className="reef" ref={canvas} aria-hidden="true"/>;
}
