/** Hoạ tiết phân tử trôi nhẹ (vòng benzene, khung zig-zag, nguyên tử) đặt sau tiêu đề */
const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

function Benzene({ x, y, r, cls }: { x: number; y: number; r: number; cls: string }) {
  return (
    <g className={cls}>
      <polygon points={hex(x, y, r)} />
      <circle cx={x} cy={y} r={r * 0.55} />
    </g>
  );
}

export default function Deco({ variant = "band" }: { variant?: "band" | "hero" }) {
  return (
    <svg className={"deco deco-" + variant} viewBox="0 0 600 220" preserveAspectRatio="xMaxYMid slice" aria-hidden>
      <Benzene x={470} y={90} r={58} cls="fl1" />
      <Benzene x={560} y={180} r={34} cls="fl2" />
      <g className="fl3">
        <polyline points="300,40 330,22 360,40 390,22 420,40" />
        <line x1="390" y1="22" x2="390" y2="-8" />
        <line x1="396" y1="22" x2="396" y2="-8" />
      </g>
      <g className="fl2">
        <polyline points="330,190 360,172 390,190" />
        <circle cx="330" cy="190" r="6" className="dot" />
        <circle cx="390" cy="190" r="6" className="dot" />
      </g>
      <circle cx="560" cy="40" r="9" className="dot fl1" />
      <circle cx="270" cy="120" r="5" className="dot fl3" />
    </svg>
  );
}
