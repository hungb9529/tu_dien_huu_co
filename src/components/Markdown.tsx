import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import ChemScene from "./chem/ChemScene";
import { Rich } from "./Rich";
import type { Scene } from "@/lib/chem/types";

/** Chuyển cú pháp _x, _{..}, ^x, ^{..} thành thẻ sub/sup */
export function chemToHtml(t: string) {
  return t
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/_([0-9A-Za-z+\-−])/g, "<sub>$1</sub>")
    .replace(/\^([0-9A-Za-z+\-−])/g, "<sup>$1</sup>");
}

const FENCE = /```chem\n([\s\S]*?)\n```/g;

function FigRow({ json }: { json: string }) {
  let items: { s: Scene; cap?: string }[] = [];
  try {
    items = JSON.parse(json);
  } catch {
    return <p className="error">Hình lỗi định dạng.</p>;
  }
  return (
    <div className={"fig-row" + (items.length === 1 ? " single" : "")}>
      {items.map((it, i) => (
        <figure key={i} className="fig">
          <ChemScene scene={it.s} scale={1.15} />
          {it.cap && <figcaption><Rich t={it.cap} /></figcaption>}
        </figure>
      ))}
    </div>
  );
}

export default function Markdown({ children }: { children: string }) {
  const parts = children.split(FENCE);
  return (
    <div className="prose-chem">
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <FigRow key={i} json={p} />
        ) : p.trim() ? (
          <ReactMarkdown key={i} remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
            {chemToHtml(p)}
          </ReactMarkdown>
        ) : null,
      )}
    </div>
  );
}

/** Tách nội dung theo tiêu đề "## " thành các phần (mỗi phần là một tab) */
export function splitSections(body: string): { title: string; body: string }[] {
  const out: { title: string; body: string }[] = [];
  let cur: { title: string; body: string } | null = null;
  let inFence = false;
  for (const line of body.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    const m = !inFence && line.match(/^## (.+)$/);
    if (m) {
      cur = { title: m[1].trim(), body: "" };
      out.push(cur);
    } else {
      if (!cur) {
        cur = { title: "Lí thuyết", body: "" };
        out.push(cur);
      }
      cur.body += line + "\n";
    }
  }
  return out.filter((s) => s.body.trim());
}
