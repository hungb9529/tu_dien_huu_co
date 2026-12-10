import Link from "next/link";
import Deco from "@/components/Deco";

export default function Home() {
  return (
    <section className="home">
      <Deco variant="hero" />
      <div className="container home-inner">
        <h1 className="home-title">Hóa học hữu cơ</h1>
        <p className="home-lead">Phản ứng và cơ chế, xem từng mũi tên một.</p>
        <div className="part-grid">
          <Link href="/huu-co-1" className="part-tile" style={{ "--tc": "#0f766e" } as React.CSSProperties}>
            <span className="part-no">1</span>
            <span className="part-name">Hữu cơ 1</span>
            <span className="part-soon">Đang biên soạn</span>
          </Link>
          <Link href="/huu-co-2" className="part-tile" style={{ "--tc": "#1f3a68" } as React.CSSProperties}>
            <span className="part-no">2</span>
            <span className="part-name">Hữu cơ 2</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
