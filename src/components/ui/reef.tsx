"use client";

import { useEffect, useRef } from "react";

// Sample a folded surface on a fixed character grid. Where the slopes turn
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

export function Reef() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!ctx || !el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, width = 0, height = 0, step = 0;
    let px = 0, py = 0, started = -10000;
    type Cell = {x:number; y:number; v:number; glyph:string; color:string};
    let cells: Cell[] = [];

    function draw(now: number) {
      if (!ctx) return;
      const t = (now - started) / 1150;
      const wave = t < 1 && !motion.matches;
      ctx.clearRect(0, 0, width, height);
      ctx.font = "600 " + (step * 1.24) + "px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const cell of cells) {
        const {x,y,glyph,v,color} = cell;
        let offset = 0;
        if (wave) {
          const d = Math.hypot(x-px, y-py);
          const r = (d - t * 225)/45;
          offset = Math.cos(r*2.3) * Math.exp(-r*r) * (1-t);
        }
        const top = y - offset*17;
        const size = step * Math.min(.97, .16 + .8*v + Math.abs(offset)*.4);
        ctx.globalAlpha = Math.min(1, .2 + v*1.15 + Math.abs(offset));
        ctx.fillStyle = offset > .27 ? "#00bcd4" : color;
        if (glyph) ctx.fillText(glyph,x,top);
        else ctx.fillRect(x-size/2,top-size/2,size,size);
      }
      if (wave) frame = requestAnimationFrame(draw);
    }
    function resize() {
      if (!ctx || !el) return;
      width = el.clientWidth;
      height = el.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio, 2);
      el.width = width * scale;
      el.height = height * scale;
      ctx.scale(scale,scale);
      step = Math.max(5.8,Math.min(12,width/111));
      const cols = Math.ceil(width/step);
      const rows = Math.ceil(height/step);
      const values = terrain(cols, rows);
      let seed = 701;
      function random() {
        seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
        return seed / 4294967296;
      }
      cells = [];
      values.forEach((value, index)=>{
        const x = (index % cols + .5) * step;
        const y = (Math.floor(index/cols) + .5) * step;
        const v = Math.min(1,Math.pow(value,.86)*(.6+random()*.72));
        const scatter = random();
        if (v < .02 && scatter > .044) return;
        const symbols = "0011+01/10";
        const glyph = random() < (v > .78 ? .14 : .33) ? symbols[Math.floor(random()*symbols.length)] : "";
        const color = v < .33 ? "#5293fa" : v > .93 ? "#132fc7" : "#195bff";
        cells.push({x,y,v:Math.max(v, random()*.22),glyph,color});
      });
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    function ripple(event: PointerEvent) {
      if (!el || motion.matches) return;
      const rect = el.getBoundingClientRect();
      px = event.clientX - rect.left;
      py = event.clientY - rect.top;
      started = performance.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    el.addEventListener("pointermove", ripple);
    el.addEventListener("pointerdown", ripple);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", ripple);
      el.removeEventListener("pointerdown", ripple);
    };
  }, []);
  return <canvas className="reef" ref={canvas} aria-hidden="true"/>;
}
