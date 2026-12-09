"use client";
import { Rich } from "./Rich";
import { LEVELS, type LevelKey } from "@/lib/levels";

export interface Q { id: string; level: string; stem: string; options: string[]; answer: number; explanation: string }

export default function QuestionCard({ q, index, chosen, onChoose, reveal }: {
  q: Q; index: number; chosen: number | null; onChoose: (i: number) => void; reveal: boolean;
}) {
  const lv = LEVELS[q.level as LevelKey];
  return (
    <div className={"qcard" + (reveal ? (chosen === q.answer ? " ok" : " bad") : "")}>
      <div className="q-top">
        <span className="q-num">Câu {index + 1}</span>
        {lv && <span className="lv" style={{ background: lv.color }}>{lv.label}</span>}
      </div>
      <div className="q-stem">{q.stem.split("\n").map((l, i) => <div key={i}><Rich t={l} /></div>)}</div>
      <div className="q-opts">
        {q.options.map((o, i) => {
          let cls = "opt";
          if (chosen === i) cls += " chosen";
          if (reveal && i === q.answer) cls += " right";
          if (reveal && chosen === i && i !== q.answer) cls += " wrong";
          return (
            <button key={i} className={cls} onClick={() => !reveal && onChoose(i)} disabled={reveal}>
              <span className="opt-letter">{"ABCD"[i]}</span><span><Rich t={o} /></span>
            </button>
          );
        })}
      </div>
      {reveal && (
        <div className="q-expl">
          <b>{chosen === q.answer ? "Chính xác." : chosen === null ? `Chưa trả lời. Đáp án: ${"ABCD"[q.answer]}.` : `Chưa đúng. Đáp án: ${"ABCD"[q.answer]}.`}</b> <Rich t={q.explanation} />
        </div>
      )}
    </div>
  );
}
