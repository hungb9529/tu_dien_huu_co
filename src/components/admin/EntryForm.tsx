"use client";
import { useMemo, useState } from "react";
import MechanismPlayer from "@/components/chem/MechanismPlayer";
import ChemScene from "@/components/chem/ChemScene";
import type { Mechanism, Scene } from "@/lib/chem/types";

type Init = Record<string, string | number | boolean>;

function tryParse<T>(t: string): { ok: true; v: T } | { ok: false; err: string } {
  if (!t.trim()) return { ok: true, v: null as T };
  try {
    return { ok: true, v: JSON.parse(t) };
  } catch (e) {
    return { ok: false, err: (e as Error).message };
  }
}

export default function EntryForm({ action, chapters, init }: {
  action: (f: FormData) => Promise<void>;
  chapters: { id: string; title: string; part: number; order: number }[];
  init: Init;
}) {
  const [mech, setMech] = useState(String(init.mechanisms));
  const [scheme, setScheme] = useState(String(init.scheme));
  const [reag, setReag] = useState(String(init.reagents));
  const [preview, setPreview] = useState(0);
  const pm = useMemo(() => tryParse<Mechanism[]>(mech), [mech]);
  const ps = useMemo(() => tryParse<Scene>(scheme), [scheme]);
  const pr = useMemo(() => tryParse<unknown[]>(reag), [reag]);
  return (
    <form action={action} className="form">
      <input type="hidden" name="id" value={String(init.id)} />
      <div className="row3">
        <label>Chương
          <select name="chapterId" defaultValue={String(init.chapterId)}>
            {chapters.map((c) => <option key={c.id} value={c.id}>HC{c.part} · Ch.{c.order} · {c.title}</option>)}
          </select>
        </label>
        <label>Thứ tự<input name="order" type="number" defaultValue={Number(init.order)} /></label>
        <label>Phân loại<input name="category" required defaultValue={String(init.category)} placeholder="Cộng nucleophile C" /></label>
      </div>
      <div className="row2">
        <label>Tiêu đề<input name="title" required defaultValue={String(init.title)} /></label>
        <label>Tiêu đề tiếng Anh<input name="titleEn" defaultValue={String(init.titleEn)} /></label>
      </div>
      <div className="row2">
        <label>Slug<input name="slug" required defaultValue={String(init.slug)} /></label>
        <label>Từ khoá tìm kiếm<input name="keywords" defaultValue={String(init.keywords)} /></label>
      </div>
      <label>Tóm tắt<textarea name="summary" rows={3} defaultValue={String(init.summary)} /></label>
      <label>Lí thuyết (markdown; chỉ số dưới H_2O, trên H_3O^+, nhóm ^{"{2+}"})<textarea name="body" rows={14} defaultValue={String(init.body)} /></label>
      <label>Ví dụ (mỗi dòng một ví dụ)<textarea name="examples" rows={4} defaultValue={String(init.examples)} /></label>
      <label>Tài liệu tham khảo<input name="references" defaultValue={String(init.references)} /></label>

      <label>Tác nhân (JSON: {"[{\"name\", \"formula\", \"role\", \"notes\"}]"}) {!pr.ok && <span className="error"> Lỗi JSON: {pr.err}</span>}
        <textarea name="reagents" rows={8} className="mono" value={reag} onChange={(e) => setReag(e.target.value)} />
      </label>

      <label>Sơ đồ tổng quát (JSON scene, có thể để trống) {!ps.ok && <span className="error"> Lỗi JSON: {ps.err}</span>}
        <textarea name="scheme" rows={6} className="mono" value={scheme} onChange={(e) => setScheme(e.target.value)} />
      </label>
      {ps.ok && ps.v && <div className="card"><ChemScene scene={ps.v} /></div>}

      <label>Cơ chế (JSON) {!pm.ok && <span className="error"> Lỗi JSON: {pm.err}</span>}
        <textarea name="mechanisms" rows={16} className="mono" value={mech} onChange={(e) => setMech(e.target.value)} />
      </label>
      <details className="help">
        <summary>Hướng dẫn cấu trúc JSON cơ chế</summary>
        <pre>{`[{ "title": "...", "conditions": "...",
   "steps": [{ "title": "...", "note": "...",
     "scene": { "w":520, "h":220,
       "atoms": [{ "id":"O", "x":150, "y":106, "label":"O", "lp":[40,140], "charge":"+", "ca":90 }],
       "bonds": [{ "id":"C-O", "a":"C", "b":"O", "o":2 }],
       "texts": [{ "x":300, "y":120, "t":"H_3O^+" }] },
     "arrows": [{ "from": {"lp":"O","ang":40} | {"bond":"C-O"} | {"atom":"X"},
                  "to": {"atom":"H"} | {"mid":["C","O"]},
                  "bend": 25, "action": "Mũi tên làm gì", "source": "Electron/tác nhân từ đâu" }] }],
   "final": { "title": "...", "scene": {...}, "note": "..." } }]`}</pre>
      </details>
      {pm.ok && Array.isArray(pm.v) && pm.v.length > 0 && (
        <div className="card">
          <div className="muted small">Xem trước cơ chế: {pm.v.map((m, i) => <button type="button" key={i} className={"btn btn-sm " + (i === preview ? "btn-primary" : "btn-ghost")} onClick={() => setPreview(i)}>{i + 1}. {m.title}</button>)}</div>
          {pm.v[preview] && <MechanismPlayer key={preview + mech.length} mech={pm.v[preview]} />}
        </div>
      )}
      <label className="check"><input type="checkbox" name="published" defaultChecked={Boolean(init.published)} /> Hiển thị</label>
      <button className="btn btn-primary" disabled={!pm.ok || !ps.ok || !pr.ok}>Lưu mục</button>
    </form>
  );
}
