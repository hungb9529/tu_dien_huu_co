"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import QuestionCard, { type Q } from "./QuestionCard";
import { LEVELS, LEVEL_ORDER } from "@/lib/levels";

export default function QuizRunner({ chapterId, questions, loggedIn }: { chapterId: string; questions: Q[]; loggedIn: boolean }) {
  const [ans, setAns] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const score = useMemo(() => questions.filter((q) => ans[q.id] === q.answer).length, [ans, questions]);
  const byLevel = LEVEL_ORDER.map((lv) => {
    const qs = questions.filter((q) => q.level === lv);
    return { lv, total: qs.length, ok: qs.filter((q) => ans[q.id] === q.answer).length };
  });

  async function submit() {
    setDone(true);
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
      {questions.map((q, i) => (
        <QuestionCard key={q.id} q={q} index={i} chosen={ans[q.id] ?? null} reveal={done} onChoose={(c) => setAns({ ...ans, [q.id]: c })} />
      ))}
      {!done && (
        <div className="submit-bar">
          <span>Đã trả lời {answered}/{questions.length}</span>
          <button className="btn btn-primary" onClick={submit}>Nộp bài và xem lời giải</button>
        </div>
      )}
    </div>
  );
}
