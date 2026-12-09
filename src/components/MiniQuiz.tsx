"use client";
import { useState } from "react";
import QuestionCard, { type Q } from "./QuestionCard";

export default function MiniQuiz({ questions }: { questions: Q[] }) {
  const [ans, setAns] = useState<Record<string, number>>({});
  return (
    <div className="mini-quiz">
      {questions.map((q, i) => (
        <QuestionCard key={q.id} q={q} index={i} chosen={ans[q.id] ?? null} reveal={ans[q.id] !== undefined} onChoose={(c) => setAns({ ...ans, [q.id]: c })} />
      ))}
    </div>
  );
}
