"use client";

import { useState } from "react";
import { Layers } from "@/components/ui/layers";

const modes = [
  { title: "参数造型", prompt: "同样的 17 层切片，旋转多少才有想要的轮廓？", label: "总扭转角", unit: "°", min: 0, max: 180, start: 104 },
  { title: "收纳内托", prompt: "工具严丝合缝地放进去，手指还能从两侧取出来吗？", label: "取物槽半径", unit: " mm", min: 0, max: 22, start: 14 },
  { title: "切片配色", prompt: "保留蓝色基底，试着改变切片的高光颜色，比较不同配色。", label: "切片色相", unit: "°", min: 0, max: 359, start: 25 },
];

function Tray({ radius }: {radius: number}) {
  return (
    <svg viewBox="0 0 360 280" className="tray" aria-label="工具收纳内托俯视图">
      <rect x="39" y="28" width="282" height="234" rx="22" fill="#98adc8"/>
      <rect x="39" y="20" width="282" height="234" rx="22" fill="#fbfdff" stroke="#b1c3da"/>
      <rect x="126" y="39" width="108" height="196" rx="13" fill="#486487"/>
      {[126,234].map(x=><circle key={x} cx={x} cy="137" r={radius*2.25} fill="#486487"/>)}
      <rect x="130" y="43" width="100" height="188" rx="11" fill="#d9e2ed"/>
      <rect x="133" y="45" width="94" height="180" rx="10" fill="#f7faff"/>
      <circle cx="180" cy="84" r="24" fill="#1355f4"/>
      <circle cx="180" cy="84" r="15" fill="#a6cafc"/>
      {[170,180,190].map(y=><path key={y} d={`M158 ${y}h44`} stroke="#c1cede" strokeWidth="3"/>)}
      {radius>0 && <path d={`M234 137h${radius*2.25}`} stroke="white" strokeWidth="2" strokeDasharray="3 2"/>}
    </svg>
  );
}

export function Lab() {
  const [active, setActive] = useState(0);
  const [values, setValues] = useState(modes.map(m => m.start));
  const mode = modes[active];
  const value = values[active];
  function update(n: number) {
    setValues(old => old.map((v, i) => i === active ? n : v));
  }

  return (
    <section id="lab" className="wrap block-section">
      <div className="section-heading"><h2>实验室 <span>DESIGN LAB</span></h2><small>交互原型</small></div>
      <div className="lab-shell">
        <div className="lab-intro">
          <h3>三维定制实验</h3>
          <p>做潮玩打样时，我发现很多比例问题要等实物寄到才看得出来。我把下单前的确认环节拆成三个可调的小实验。</p>
        </div>
        <div className="modes" role="group" aria-label="选择实验">
          {modes.map((m, i) => <button key={m.title} aria-pressed={i === active} onClick={() => setActive(i)}>{m.title}</button>)}
        </div>
        <div className="stage">
          {active === 1 ? <Tray radius={value}/> : <Layers twist={values[0]} color={active === 2 ? `hsl(${value} 84% 53%)` : undefined} />}
          <span>FIG. 0{active + 1}</span>
        </div>
        <div className="controls">
          <p>{mode.prompt}</p>
          <label htmlFor="parameter">{mode.label}<output>{value === 0 && active === 1 ? "关闭" : value + mode.unit}</output></label>
          <input id="parameter" type="range" value={value} min={mode.min} max={mode.max} onChange={e=>update(Number(e.target.value))}/>
          <div><small>浏览器内模拟 · 不生成打印文件</small><button onClick={() => setValues(modes.map(m => m.start))}>重置</button></div>
        </div>
      </div>
    </section>
  );
}
