import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

/** Chuyển cú pháp _x, _{..}, ^x, ^{..} thành thẻ sub/sup */
export function chemToHtml(t: string) {
  return t
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/_([0-9A-Za-z+\-−])/g, "<sub>$1</sub>")
    .replace(/\^([0-9A-Za-z+\-−])/g, "<sup>$1</sup>");
}

export default function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-chem">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
        {chemToHtml(children)}
      </ReactMarkdown>
    </div>
  );
}
