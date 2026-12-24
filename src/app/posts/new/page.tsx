import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getParam } from "@/lib/search-params";
import { findAllApps } from "@/repositories/app-repository";
import { PostForm } from "./post-form";

export const metadata: Metadata = {
  title: "トラブル情報を投稿する",
  description:
    "マッチングアプリ・出会い系で遭遇した詐欺・業者・美人局などのトラブルを投稿するページです。あなたの情報が次の誰かの被害を防ぎます。",
  robots: { index: false },
};

export default async function NewPostPage({
  searchParams,
}: PageProps<"/posts/new">) {
  const params = await searchParams;
  const apps = await findAllApps();
  const appSlug = getParam(params, "app");
  const defaultApp = apps.find((app) => app.slug === appSlug);

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[{ name: "トラブル情報を投稿する", href: "/posts/new" }]}
      />
      <h1 className="text-xl font-bold">トラブル情報を投稿する</h1>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <p className="font-bold">投稿の前にご確認ください</p>
        <ul className="mt-1 list-disc pl-5">
          <li>
            本名・電話番号・住所・勤務先・SNSアカウントなど、個人を特定できる情報は書き込まないでください。
          </li>
          <li>実際に体験した事実のみを書いてください。憶測や誹謗中傷は削除の対象です。</li>
          <li>
            金銭の被害にあった場合は、警察（#9110）や消費生活センター（188）にも相談してください。
          </li>
        </ul>
      </div>
      <PostForm apps={apps} defaultAppId={defaultApp?.id} />
    </div>
  );
}
