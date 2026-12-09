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
              <span className="opt-letter">{"ABCD"[i]}</span><span className="opt-text"><Rich t={o} /></span>
              {reveal && i === q.answer && <span className="mark ok" aria-label="đúng">✓</span>}
              {reveal && chosen === i && i !== q.answer && <span className="mark bad" aria-label="sai">✗</span>}
            </button>
          );
        })}
      </div>
      {reveal && chosen === q.answer && (
        <div className="q-good"><span className="smile" aria-hidden>😊</span> Chính xác!</div>
      )}
      {reveal && chosen !== q.answer && (
        <div className="q-expl">
          <div className="q-bad-head"><span className="mark bad">✗</span> {chosen === null ? "Chưa trả lời." : "Chưa đúng."} Đáp án đúng: <b>{"ABCD"[q.answer]}</b></div>
          <Rich t={q.explanation} />
        </div>
      )}
    </div>
  );
}
