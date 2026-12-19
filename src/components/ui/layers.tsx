import { useId } from "react";

// Project each plate into the same oblique view. Varying rotation through
// the stack links the cover graphic to the parametric model in the lab.
export function Layers({ twist = 104, color = "#1355f4" }: { twist?: number; color?: string }) {
  const id = useId().replaceAll(":", "");
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg viewBox="0 0 430 370" fill="none" className="layers" aria-hidden="true">
      <defs>
        <linearGradient id={id+"-face"} x1="0" y1="0" x2="1" y2=".4">
          <stop stopColor="#effcff" /><stop offset=".12" stopColor="#80d6ff" />
          <stop offset=".43" stopColor={color} /><stop offset=".82" stopColor="#102990" />
          <stop offset="1" stopColor="#4699ff" />
        </linearGradient>
        <linearGradient id={id+"-edge"}>
          <stop stopColor={color} /><stop offset=".27" stopColor="#c8f4ff" />
          <stop offset=".35" stopColor="#6fc5ff"/><stop offset=".62" stopColor={color} />
          <stop offset="1" stopColor="#0a2677" />
        </linearGradient>
        <radialGradient id={id+"-shadow"}>
          <stop stopColor={color} stopOpacity=".33"/><stop offset="1" stopColor={color} stopOpacity="0"/>
        </radialGradient>
        <rect id={id+"-plate"} x="-115" y="-105" width="230" height="210" rx="39" />
      </defs>
      <ellipse cx="215" cy="308" rx="207" ry="55" fill={paint("shadow")}/>
      <g transform="rotate(-11 215 185)">
        {Array.from({ length: 17 }, (_, i) => {
          const angle = 24 + twist * i / 16;
          const plane = `scale(1 .54) rotate(${angle})`;
          return (
            <g key={i} transform={`translate(215 ${265 - i * 10})`}>
              <use href={"#"+id+"-plate"} transform={`translate(0 5) ${plane}`} fill={paint("edge")} stroke={color} strokeWidth="1.5"/>
              <use href={"#"+id+"-plate"} transform={plane} fill={paint("face")} fillOpacity=".87" stroke="#e6faff" strokeWidth="1.8"/>
              <use href={"#"+id+"-plate"} transform={plane+" scale(.96)"} stroke="#fff" strokeOpacity=".42"/>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
