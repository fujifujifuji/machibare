import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EMAIL_UNVERIFIED_ERROR, isGoogleLoginEnabled } from "@/lib/auth";
import { getParam } from "@/lib/search-params";
import { getViewer } from "@/lib/viewer";
import { GoogleLoginButton } from "./google-login-button";

export const metadata: Metadata = {
  title: "ログイン",
  robots: { index: false, follow: false },
};

/** ログインに失敗すると /login?error=コード で戻ってくる */
function errorMessage(code: string): string {
  switch (code) {
    case "access_denied":
      return "ログインがキャンセルされました。";
    case "account_not_linked":
      return "このメールアドレスは、別のアカウントですでに登録されているため、ログインできません。";
    case EMAIL_UNVERIFIED_ERROR:
      return "Google アカウントのメールアドレスの確認が済んでいないため、ログインできません。";
    default:
      return "ログインできませんでした。もう一度お試しください。";
  }
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  if (await getViewer()) redirect("/");
  const error = getParam(await searchParams, "error");

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ name: "ログイン", href: "/login" }]} />
      <div className="mx-auto max-w-sm space-y-4 rounded-lg border border-zinc-200 bg-white p-6">
        <h1 className="text-center text-xl font-bold">ログイン</h1>
        {error && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage(error)}
          </p>
        )}
        {isGoogleLoginEnabled() ? (
          <GoogleLoginButton />
        ) : (
          <p className="text-center text-sm text-zinc-600">現在ログインを利用できません。</p>
        )}
        <p className="text-xs leading-relaxed text-zinc-500">
          ログインすると、
          <Link href="/terms" className="underline">
            利用規約
          </Link>
          と
          <Link href="/privacy" className="underline">
            プライバシーポリシー
          </Link>
          に同意したものとみなします。Google
          の名前・メールアドレス・画像がサイト上に表示されることはありません。
          投稿・コメントはログインしなくても利用できます。
        </p>
      </div>
    </div>
  );
}
