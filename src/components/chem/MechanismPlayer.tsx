"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { ArrowEnd, Mechanism } from "@/lib/chem/types";
import { arrowGeom, fitBox } from "@/lib/chem/geom";
import { SceneLayers } from "./ChemScene";
import { Rich } from "@/components/Rich";

const ARROW = "#d1343b";

function endAtoms(e: ArrowEnd): string[] {
  if ("lp" in e) return [e.lp];
  if ("atom" in e) return [e.atom];
  if ("mid" in e) return e.mid;
  return [];
}

export default function MechanismPlayer({ mech }: { mech: Mechanism }) {
  const total = mech.steps.length + (mech.final ? 1 : 0);
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);

  const isFinal = step >= mech.steps.length;
  const cur = isFinal ? null : mech.steps[step];
  const scene = isFinal ? mech.final!.scene : cur!.scene;
  const nArrows = cur?.arrows.length ?? 0;

  const next = useCallback(() => {
    if (!isFinal && shown < nArrows) setShown((s) => s + 1);
    else if (step < total - 1) {
      setStep((s) => s + 1);
      setShown(0);
    }
  }, [isFinal, shown, nArrows, step, total]);

  const prev = useCallback(() => {
    if (shown > 0) setShown((s) => s - 1);
    else if (step > 0) {
      const p = step - 1;
      setStep(p);
      setShown(mech.steps[p].arrows.length);
    }
  }, [shown, step, mech.steps]);

  const reset = () => {
    setStep(0);
    setShown(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const geoms = useMemo(() => {
    if (!cur) return [];
    return cur.arrows.map((a) => {
      try {
        return arrowGeom(cur.scene, a.from, a.to, a.bend ?? 30, a.half);
      } catch (err) {
        console.error(err);
        return null;
      }
    });
  }, [cur]);

  const vb = useMemo(() => fitBox(scene, cur?.arrows ?? []), [scene, cur]);

  const highlight = cur && shown > 0 ? [...endAtoms(cur.arrows[shown - 1].from), ...endAtoms(cur.arrows[shown - 1].to)] : undefined;
  const atEnd = step === total - 1 && (isFinal || shown >= nArrows);

  return (
    <div className="mech">
      <div className="mech-head">
        <div>
          <div className="mech-kicker">Cơ chế phản ứng</div>
          <h3 className="mech-title">{mech.title}</h3>
          {mech.conditions && <div className="mech-cond"><Rich t={mech.conditions} /></div>}
        </div>
        <div className="mech-steps" aria-label="Các giai đoạn">
          {Array.from({ length: total }, (_, i) => (
            <button key={i} className={"dot" + (i === step ? " on" : i < step ? " done" : "")}
              onClick={() => { setStep(i); setShown(0); }} title={i < mech.steps.length ? mech.steps[i].title : mech.final?.title}>
              {i < mech.steps.length ? i + 1 : "✓"}
            </button>
          ))}
        </div>
      </div>

      <div className="mech-body">
        <div className="mech-canvas" onClick={next} title="Nhấp để hiện mũi tên tiếp theo">
          <div className="mech-stage-title">
            {isFinal ? mech.final!.title : `Giai đoạn ${step + 1}: ${cur!.title}`}
          </div>
          <svg key={step} viewBox={vb.join(" ")} className="fade-in mech-svg" style={{ width: "100%", height: "auto", maxWidth: vb[2] * 1.6 }}>
            <SceneLayers scene={scene} highlight={highlight} />
            {geoms.slice(0, shown).map((g, i) =>
              g ? (
                <g key={`${step}-${i}`} className="e-arrow">
                  <path d={g.d} fill="none" stroke={ARROW} strokeWidth={1.35} strokeLinecap="round" pathLength={1} className="e-path" />
                  <path d={g.head} fill={ARROW} className="e-head" />
                  <g className="e-num">
                    <circle cx={g.label[0]} cy={g.label[1]} r={7} fill="#fff" stroke={ARROW} strokeWidth={0.9} />
                    <text x={g.label[0]} y={g.label[1] + 3.4} fontSize={9.5} textAnchor="middle" fill={ARROW} fontWeight={700}>{i + 1}</text>
                  </g>
                </g>
              ) : null,
            )}
          </svg>
          {!isFinal && shown < nArrows && <div className="mech-hint">Nhấp vào khung (hoặc phím →) để hiện mũi tên {shown + 1}/{nArrows}</div>}
          {!isFinal && shown >= nArrows && step < total - 1 && <div className="mech-hint">Nhấp để xem kết quả giai đoạn này →</div>}
        </div>

        <aside className="mech-explain">
          {isFinal ? (
            <div className="explain-card final">
              <div className="ex-title">{mech.final!.title}</div>
              {mech.final!.note && <p><Rich t={mech.final!.note} /></p>}
            </div>
          ) : (
            <>
              {cur!.note && <p className="step-note"><Rich t={cur!.note} /></p>}
              {cur!.arrows.slice(0, shown).map((a, i) => (
                <div key={i} className={"explain-card" + (i === shown - 1 ? " latest" : "")}>
                  <div className="ex-num">{i + 1}</div>
                  <div>
                    <div className="ex-action"><Rich t={a.action} /></div>
                    <div className="ex-source"><span>Nguồn electron / tác nhân:</span> <Rich t={a.source} /></div>
                  </div>
                </div>
              ))}
              {shown === 0 && <p className="muted">Chưa có mũi tên nào. Nhấp vào khung hình để bắt đầu.</p>}
            </>
          )}
        </aside>
      </div>

      <div className="mech-controls">
        <button onClick={prev} disabled={step === 0 && shown === 0}>← Lùi</button>
        <button onClick={reset}>↺ Từ đầu</button>
        <button className="primary" onClick={next} disabled={atEnd}>Tiếp →</button>
      </div>
    </div>
  );
}
