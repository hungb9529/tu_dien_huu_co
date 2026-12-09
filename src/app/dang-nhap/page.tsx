import { providerList } from "@/lib/auth";
import SignInButtons from "@/components/SignInButtons";
export const dynamic = "force-dynamic";
export const metadata = { title: "Đăng nhập" };

export default async function Page({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const sp = await searchParams;
  const p = providerList();
  return (
    <div className="container section login-wrap">
      <div className="login-card">
        <h1>Đăng nhập</h1>
        <p className="muted">Đăng nhập để lưu kết quả luyện tập và xem lịch sử làm bài.</p>
        {sp.error && <p className="error">Đăng nhập không thành công ({sp.error}). Vui lòng thử lại.</p>}
        <SignInButtons providers={p} callbackUrl={sp.callbackUrl ?? "/"} />
        {!p.google && !p.facebook && <p className="muted small">Quản trị viên chưa cấu hình khoá Google/Facebook (GOOGLE_CLIENT_ID, FACEBOOK_CLIENT_ID…).</p>}
      </div>
    </div>
  );
}
