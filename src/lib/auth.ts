import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { createHash } from "crypto";
import { prisma } from "./db";

// Nếu chưa đặt NEXTAUTH_SECRET, suy ra khoá bí mật từ chuỗi kết nối CSDL (chỉ có trên máy chủ)
const secret =
  process.env.NEXTAUTH_SECRET ??
  (process.env.DATABASE_URL ? createHash("sha256").update("nextauth:" + process.env.DATABASE_URL).digest("hex") : undefined);
if (!process.env.NEXTAUTH_SECRET && secret) process.env.NEXTAUTH_SECRET = secret;

const adminEmails = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

export const isAdminEmail = (email?: string | null) => !!email && adminEmails.includes(email.toLowerCase());

const providers: NextAuthOptions["providers"] = [];
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET)
  providers.push(GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET }));
if (process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET)
  providers.push(FacebookProvider({ clientId: process.env.FACEBOOK_CLIENT_ID, clientSecret: process.env.FACEBOOK_CLIENT_SECRET }));

// Đăng nhập thử khi phát triển (KHÔNG bật trên máy chủ thật)
export const devLoginEnabled = process.env.DEV_LOGIN === "1" && process.env.NODE_ENV !== "production";
if (devLoginEnabled)
  providers.push(
    CredentialsProvider({
      id: "dev",
      name: "Tài khoản thử",
      credentials: { email: { label: "Email", type: "email" } },
      async authorize(c) {
        const email = c?.email?.toLowerCase();
        if (!email) return null;
        const user = await prisma.user.upsert({ where: { email }, update: {}, create: { email, name: email.split("@")[0] } });
        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  );

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  secret,
  providers,
  session: { strategy: "jwt" },
  pages: { signIn: "/dang-nhap" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.uid = user.id;
      if (token.uid) {
        const u = await prisma.user.findUnique({ where: { id: token.uid as string }, select: { role: true, email: true } });
        let role = u?.role ?? "USER";
        if (role !== "ADMIN" && isAdminEmail(u?.email)) {
          await prisma.user.update({ where: { id: token.uid as string }, data: { role: "ADMIN" } });
          role = "ADMIN";
        }
        token.role = role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.uid as string;
        session.user.role = (token.role as string) ?? "USER";
      }
      return session;
    },
  },
};

export const auth = () => getServerSession(authOptions);

export async function requireAdmin() {
  const s = await auth();
  if (!s?.user || s.user.role !== "ADMIN") throw new Error("Bạn không có quyền quản trị.");
  return s;
}

export const providerList = () => ({
  google: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
  facebook: !!(process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET),
  dev: devLoginEnabled,
});
