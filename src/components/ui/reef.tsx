"use client";

import { useEffect, useRef } from "react";

// Sample a folded surface on a square grid. Where the slopes turn
// towards the viewer, more samples hit the same cell and the ink gets denser.
function terrain(cols: number, rows: number) {
  const ink = new Float32Array(cols * rows);
  const { sin, cos, exp, PI } = Math;
  for (let i = 0; i < cols; i++) {
    const x = i / cols;
    for (let j = 0; j < 400; j++) {
      const z = j / 400;
      const crest = exp(-(((x - .64 + .26 * cos(5*z + .6)) / .235) ** 2));
      const y = .53 + z * .30 + .14 * sin(7*x + 4*z) + .08*cos(14*x - 2*z)
        - .43 * crest * (.5 + .5 * sin(z * PI));
      const level = y * rows;
      const k = Math.floor(level);
      if (k < 0 || k >= rows - 1) continue;
      const amount = (.055 + .042 * sin(42*z + 3*x)) * rows/64;
      ink[k*cols+i] += (1-level+k) * amount;
      ink[(k+1)*cols+i] += (level-k) * amount;
    }
  }
  return ink;
}

type Pixel = {
  x: number; y: number; size: number; color: string; alpha: number;
  phase: number; speed: number; amplitude: number;
};

export function Reef() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const zone = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const band = zone.current;
    const ctx = el?.getContext("2d");
    if (!ctx || !el || !band) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, timer = 0, visible = false;
    let px = 0, py = 0, started = -Infinity;
    let scale = 1;
    let pixels: Pixel[] = [];

    // Keep square edges on physical pixels, even at fractional screen scales.
    function draw(now: number) {
      if (!ctx || !el) return;
      const still = reduced.matches;
      const t = (now - started) / 920;
      const wave = t < 1 && !still;
      ctx.clearRect(0, 0, el.width, el.height);
      for (const {x,y,size,alpha,color,phase,speed,amplitude} of pixels) {
        const time = now * speed + phase;
        const dx = still ? 0 : Math.sin(time) * amplitude * .66;
        const dy = still ? 0 : Math.sin(time * 1.37 + phase) * amplitude;
        let offset = 0;
        if (wave) {
          const r = (Math.hypot(x-px, y-py) - t * 190) / 40;
          offset = Math.cos(r*2.3) * Math.exp(-r*r) * (1-t);
        }
        ctx.globalAlpha = Math.min(1, alpha + Math.abs(offset)*.35);
        ctx.fillStyle = offset > .35 ? "#00b9f5" : color;
        ctx.fillRect(Math.round((x+dx)*scale), Math.round((y+dy-offset*8)*scale), size, size);
      }
      if (!still && visible && !document.hidden) {
        // Idle jitter needs only a few updates per second. Touch gets full rate.
        if (wave) frame = requestAnimationFrame(draw);
        else timer = window.setTimeout(() => { frame = requestAnimationFrame(draw); }, 50);
      }
    }

    function refresh() {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function resize() {
      if (!el || !band) return;
      const bounds = el.getBoundingClientRect();
      const area = band.getBoundingClientRect();
      if (!bounds.width || !area.height) return;
      scale = Math.min(window.devicePixelRatio, 2);
      el.width = Math.round(bounds.width * scale);
      el.height = Math.round(bounds.height * scale);
      const step = Math.max(8,Math.round(area.width / 68));
      const cols = Math.ceil(area.width / step);
      const rows = Math.ceil(area.height / step);
      const values = terrain(cols, rows);
      const mobile = area.width >= bounds.width - 1;
      let seed = 701;
      function random() {
        seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
        return seed / 4294967296;
      }
      pixels = [];
      // The same grid extends behind the copy in a much paler tint.
      const left = area.left - bounds.left;
      const top = area.top - bounds.top;
      for (let j = Math.floor(-top/step); j < rows + Math.ceil((bounds.height-area.height-top)/step); j++) {
        for (let i = Math.floor(-left/step); i < cols; i++) {
          const x = left + i*step;
          const y = top + j*step;
          const value = i >= 0 && j >= 0 && j < rows ? values[j*cols+i] : 0;
          const fade = mobile ? Math.min(1, (j+1)/3, (rows-j)/3) : Math.min(1,(i+1)/(cols*.32));
          const v = Math.min(1, Math.pow(value,.72) * (.68+random()*.61)) * Math.max(0,fade);
          const mist = v < .04;
          if (mist && random() > .19) continue;
          const size = Math.round(step * scale * (mist ? .32 + random()*.62 : .45 + .45*v));
          const color = mist ? "#638cff" : v < .35 ? "#528cff" : v > .92 ? "#1239df" : "#175bff";
          const alpha = mist ? .035 + random()*.09 : .21 + v*.79;
          const inset = (step - size/scale)/2;
          pixels.push({
            x:x+inset, y:y+inset, size, color, alpha,
            phase:random()*Math.PI*2, speed:.003+random()*.005,
            amplitude:Math.min(1.6,step*.16)*(.35+random()*.65)
          });
        }
      }
      refresh();
    }

    function ripple(event: PointerEvent) {
      if (!el || reduced.matches) return;
      const rect = el.getBoundingClientRect();
      px = event.clientX - rect.left;
      py = event.clientY - rect.top;
      started = performance.now();
      refresh();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    observer.observe(band);
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    viewport.observe(el);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    el.addEventListener("pointermove", ripple);
    el.addEventListener("pointerdown", ripple);
    return () => {
      observer.disconnect();
      viewport.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      el.removeEventListener("pointermove", ripple);
      el.removeEventListener("pointerdown", ripple);
    };
  }, []);
  return (
    <>
      <canvas className="reef" ref={canvas} aria-hidden="true"/>
      <span className="reef-zone" ref={zone} aria-hidden="true"/>
    </>
  );
}
