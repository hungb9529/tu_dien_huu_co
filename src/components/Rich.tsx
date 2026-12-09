import React from "react";
import { textSegments } from "@/lib/chem/geom";

/** Hiển thị chuỗi có chỉ số: H_3O^+ ; **đậm** ; *nghiêng* */
export function Rich({ t }: { t: string }) {
  const parts = t.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}><Formula t={p.slice(2, -2)} /></strong>;
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i}><Formula t={p.slice(1, -1)} /></em>;
        return <Formula key={i} t={p} />;
      })}
    </>
  );
}

export function Formula({ t }: { t: string }) {
  return (
    <>
      {textSegments(t).map((s, i) =>
        s.k === "sub" ? <sub key={i}>{s.t}</sub> : s.k === "sup" ? <sup key={i}>{s.t}</sup> : <React.Fragment key={i}>{s.t}</React.Fragment>,
      )}
    </>
  );
}
