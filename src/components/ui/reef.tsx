"use client";

import { useEffect, useRef, useState } from "react";

const patterns = ["光环", "字标", "矩阵"];
const blues = ["#09104e", "#1120a2", "#1638e5", "#195cff", "#4487ff", "#79bfff", "#7ce8ff", "#c9f5ff", "#fafeff"];
type Pixel = {
  x: number; y: number; size: number; color: string; alpha: number;
  phase: number; speed: number; amplitude: number;
};

// Sample the front surface of an inclined torus on a square raster.
// The depth test keeps the highlight on the visible side of the ring.
function ring(columns: number, rows: number) {
  const depth = new Float32Array(columns*rows).fill(-2);
  const shades = new Float32Array(columns*rows).fill(-1);
  const {sin,cos,PI} = Math;
  const unit = Math.min(columns/3.0, rows/2.39);
  for (let i=0; i<columns*5; i++) {
    const u = 2*PI*i/(columns*5);
    const a = cos(u), b = sin(u);
    for (let j=0; j<rows*3; j++) {
      const v = 2*PI*j/(rows*3);
      const c = cos(v), s = sin(v);
      const r = 1 + .405*c;
      const X = a*r, Y = .53*b*r - .848*.405*s;
      const z = .848*b*r + .53*.405*s;
      const x = Math.floor(columns/2 + (.90*X+.436*Y)*unit);
      const y = Math.floor(rows/2 + (.90*Y-.436*X)*unit);
      const k = x + columns*y;
      if (depth[k]>=z) continue;
      depth[k] = z;
      const nx = .90*a*c + .436*(.53*b*c - .848*s);
      const ny = .90*(.53*b*c - .848*s) - .436*a*c;
      const nz = .848*b*c + .53*s;
      const light = -.38*nx - .85*ny + .28*nz;
      const shine = Math.exp(-(((light-.85)/.115)**2));
      const rim = (1-Math.abs(nz))**3;
      shades[k] = Math.max(0, .32 + .32*light + .37*shine + .61*rim + .12*sin(8*v+3*u));
    }
  }
  return shades;
}

const initials = [
  "11111111100001111111111000",
  "11111111111001111111111100",
  "11111111111101111111111110",
  "11110000111101111000011110",
  "11110000111101111000011110",
  "11110000111101111000011110",
  "11110000111101111111111100",
  "11110000111101111111111000",
  "11110000111101111111110000",
  "11110000111101111001111000",
  "11110000111101111000111100",
  "11111111111101111000011110",
  "11111111111001111000001111",
  "11111111100001111000000111",
];

// The frame describes the art only, leaving the typography and links untouched.
function compose(mode:number, area:DOMRect, bounds:DOMRect, scale:number) {
  const pixels: Pixel[] = [];
  const mobile = area.width >= bounds.width-1;
  const cx = area.left - bounds.left + area.width * (mobile ? .5 : .54);
  const cy = area.top - bounds.top + area.height/2;
  const w = Math.min(area.width*(mobile ? 1 : .84), area.height*2.15);
  const h = area.height;
  let seed = 791;
  function random() {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return seed / 4294967296;
  }
  function add(x:number, y:number, edge:number, color:string, alpha=1) {
    const size = Math.max(1,Math.round(edge*scale));
    pixels.push({ x:x-size/(2*scale), y:y-size/(2*scale), size, color, alpha,
      phase:random()*Math.PI*2, speed:.0028+random()*.004,
      amplitude:Math.min(1.45, edge*.18)*(.4+random()*.6) });
  }
  const blue = (v:number) => blues[Math.max(0,Math.min(8,Math.round(v*8)))];
  if (mode === 0) {
    const step = Math.max(3,Math.round(h/74));
    const cols = Math.ceil(w/step), rows = Math.ceil(h/step);
    const shades = ring(cols,rows);
    shades.forEach((v,index)=>{
      const x = (index%cols+.5-cols/2)*step;
      const y = (Math.floor(index/cols)+.5-rows/2)*step;
      if (v < 0) return;
      const drift = Math.pow(random(),10);
      const color = blue(v + (random()-.5)*.19);
      if (drift < .55) add(cx+x,cy+y,step*(.86+random()*.17),color);
      if (drift > .38) {
        add(cx+x-w*.17*drift,cy+y+h*(random()-.5)*.34,step*(.6+random()*.85),color,.3+random()*.6);
      }
    });
  } else if (mode === 1) {
    const step = Math.min(w/35,h/19)/2;
    const cols = initials[0].length*2;
    for(let j=0;j<initials.length*2;j++) {
      const y = cy+(j+.5-initials.length)*step;
      const shift = j===8 ? 2 : j===19 ? -2 : 0;
      for(let i=0;i<cols;i++) {
        if (initials[Math.floor(j/2)][Math.floor(i/2)]!=="1") continue;
        const x = cx+(i+.5-cols/2+shift)*step;
        const color = blue(.06+.44*(i/cols)+.09*Math.cos(j/4)+.11*random());
        const trail = random()**5;
        if(trail<.73) add(x,y,step*.92,color);
        if(trail>.52) add(x-step*Math.round(trail*9),y,step*.8,color,.18+random()*.45);
      }
    }
  } else {
    const step = Math.min(w/28,h/14);
    for (let i=-15; i<=15; i++) {
      for (let j=-7; j<=7; j++) {
        const u=i/14, v=j/7;
        const stripe = (u+.62*v);
        const density = Math.exp(-stripe*stripe*3.2 - .6*(u*u+v*v));
        const level = .15 + density*.85;
        if(random()>level) continue;
        const color = stripe<-.18 ? "#6871ff" : stripe>.24 ? "#009eea" : blue(.05+random()*.42);
        const x = cx+step*i, y = cy+step*j;
        const n = random()>.76 ? 2 : 1;
        for(let a=0;a<n;a++) for(let b=0;b<n;b++) {
          const edge = step/n;
          add(x+(a-(n-1)/2)*edge, y+(b-(n-1)/2)*edge,
            edge*(.52+random()*.42),color,level*(.3+.7*random()));
        }
      }
    }
  }
  // Sparse, pale pixels echo the composition at the edges.
  const step = mobile ? 11 : 17;
  for(let x=step/2; x<bounds.width; x+=step) {
    for(let y=step/2; y<bounds.height; y+=step) {
      const d = Math.hypot((x-cx)/w,(y-cy)/h);
      if (d < .34 || random() > .085) continue;
      add(x,y,step*(.2+.43*random()),"#4175ff",(.05+random()*.29)*Math.max(.18,1.7-2*d));
    }
  }
  return pixels;
}

export function Reef() {
  const [mode,setMode] = useState(0);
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
      pixels = compose(mode,area,bounds,scale);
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
  }, [mode]);
  return (
    <>
      <canvas className="reef" ref={canvas} aria-hidden="true"/>
      <div className="reef-zone">
        <span className="art-bounds" ref={zone} aria-hidden="true"/>
        <div className="pattern-switch" role="group" aria-label="切换背景">
          {patterns.map((label,i)=>(
            <button key={label} type="button" aria-pressed={mode===i} onClick={()=>setMode(i)}>
              <span>0{i+1}</span>{label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
