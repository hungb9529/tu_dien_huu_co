import { redirect } from "next/navigation";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  redirect(`/chuong/${(await params).slug}/aldehyde#luyen-tap`);
}
