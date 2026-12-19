"use client";

import { useEffect, useRef } from "react";

type Pixel = {
  x: number; y: number; size: number; color: string; alpha: number;
  phase: number; speed: number; amplitude: number;
};

const palette = ["#1240f5", "#366dff", "#258cff", "#5cc8ff", "#727bff"];

// One edge-to-edge mosaic. Vary local density instead of moving the text
// into a separate column or drawing an isolated object beside it.
function compose(width:number, height:number, scale:number) {
  const pixels: Pixel[] = [];
  const step = Math.min(28,Math.max(14, Math.round(width/56)));
  const cols = Math.ceil(width/step);
  const rows = Math.ceil(height/step);
  let seed = 701;
  function random() {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return seed / 4294967296;
  }
  function tile(x:number, y:number, side:number) {
    const u=x/width, v=y/height;
    const diagonal = u + .57*v;
    const edge = Math.max(0, Math.abs(diagonal-.785)-.21);
    const field = Math.min(1,edge*1.96 + .09*Math.sin(u*13-v*21) + .08*Math.cos(u*25+v*7));
    const center = Math.exp(-(((u-.5)/.36)**4 + ((v-.5)/.44)**4));
    const strength = Math.max(.04,field)*(1-.85*center);
    if (random() > .19+strength*1.17) return;
    const pick = random();
    const color = palette[pick<.24 ? 0 : pick<.46 ? 1 : pick<.74 ? 2 : pick<.9 ? 3 : 4];
    const alpha = (.05 + strength**1.25*.94) * (.32+random()*.68);
    const edgeLength = side * (random() < .66 ? .98 : .24+.66*random());
    pixels.push({
      x:x-edgeLength/2, y:y-edgeLength/2, size:Math.max(1,Math.round(edgeLength*scale)),
      color, alpha, phase:random()*Math.PI*2, speed:.0025+random()*.004,
      amplitude:Math.min(1.35,edgeLength*.14)*(.35+.65*random())
    });
  }
  for(let row=0;row<rows;row++) {
    for(let col=0;col<cols;col++) {
      const n = random()<.34 ? 2 : 1;
      const unit = step/n;
      for(let i=0;i<n;i++) for(let j=0;j<n;j++) {
        tile((col+(i+.5)/n)*step,(row+(j+.5)/n)*step,unit);
      }
    }
  }
  return pixels;
}

export function Reef() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!ctx || !el) return;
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
      if (!el) return;
      const bounds = el.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      scale = Math.min(window.devicePixelRatio, 2);
      el.width = Math.round(bounds.width * scale);
      el.height = Math.round(bounds.height * scale);
      pixels = compose(bounds.width,bounds.height,scale);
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
  return <canvas className="reef" ref={canvas} aria-hidden="true"/>;
}
