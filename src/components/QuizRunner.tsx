"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import QuestionCard, { type Q } from "./QuestionCard";
import { LEVELS, LEVEL_ORDER } from "@/lib/levels";

export default function QuizRunner({ chapterId, questions, loggedIn }: { chapterId: string; questions: Q[]; loggedIn: boolean }) {
  const [ans, setAns] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const [cur, setCur] = useState(0);
  const score = useMemo(() => questions.filter((q) => ans[q.id] === q.answer).length, [ans, questions]);
  const byLevel = LEVEL_ORDER.map((lv) => {
    const qs = questions.filter((q) => q.level === lv);
    return { lv, total: qs.length, ok: qs.filter((q) => ans[q.id] === q.answer).length };
  });

  async function submit() {
    setDone(true);
    setCur(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!loggedIn) return;
    const r = await fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chapterId, answers: ans }),
    });
    setSaved(r.ok ? "Đã lưu kết quả vào tài khoản." : "Không lưu được kết quả.");
  }

  const answered = Object.keys(ans).length;
  return (
    <div>
      {done && (
        <div className="result-box">
          <div className="score">{score}/{questions.length}</div>
          <div className="score-levels">
            {byLevel.filter((b) => b.total).map((b) => (
              <span key={b.lv} style={{ borderColor: LEVELS[b.lv].color, color: LEVELS[b.lv].color }}>{LEVELS[b.lv].label}: {b.ok}/{b.total}</span>
            ))}
          </div>
          <p className="muted small">{loggedIn ? saved ?? "Đang lưu…" : <>Đăng nhập để lưu lịch sử làm bài. <Link href="/dang-nhap">Đăng nhập</Link></>}</p>
          <button className="btn btn-ghost" onClick={() => { setAns({}); setDone(false); setSaved(null); }}>Làm lại</button>
        </div>
      )}
      <div className="q-dots">
        {questions.map((q, i) => {
          const st = ans[q.id] !== undefined ? (ans[q.id] === q.answer ? " ok" : " bad") : done ? " bad" : "";
          return <button key={q.id} className={"q-dot" + st + (i === cur ? " on" : "")} onClick={() => setCur(i)}>{i + 1}</button>;
        })}
      </div>
      {(() => {
        const q = questions[cur];
        return <QuestionCard key={q.id} q={q} index={cur} chosen={ans[q.id] ?? null} reveal={done || ans[q.id] !== undefined} onChoose={(c) => setAns({ ...ans, [q.id]: c })} />;
      })()}
      <div className="q-nav">
        <button className="btn btn-ghost" disabled={cur === 0} onClick={() => setCur(cur - 1)}>← Câu trước</button>
        {cur < questions.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setCur(cur + 1)}>Câu sau →</button>
        ) : !done ? (
          <button className="btn btn-primary" onClick={submit}>Nộp bài ({answered}/{questions.length})</button>
        ) : <span />}
      </div>
    </div>
  );
}
