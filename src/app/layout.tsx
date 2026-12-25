import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AccountMenu } from "@/components/account-menu";
import { SITE_NAME } from "@/lib/labels";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME}｜マッチングアプリ・出会い系のトラブル情報掲示板`,
    template: `%s｜${SITE_NAME}`,
  },
  description:
    "Tinder、Pairs、with、タップル、シュガーダディ、ペイターズ、ハッピーメール、ワクワクメール、Jメール、ラブアン、東京カレンダー、Paddyなど、マッチングアプリ・出会い系で遭遇した詐欺・業者・美人局などのトラブル情報を共有する掲示板です。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="text-2xl font-black tracking-tight text-red-600">
                {SITE_NAME}
              </span>
              <span className="hidden text-xs text-zinc-500 sm:inline">
                マッチングアプリのトラブル情報掲示板
              </span>
            </Link>
            <nav className="flex flex-wrap items-center gap-1 whitespace-nowrap text-sm font-bold sm:gap-2">
              <Link
                href="/apps"
                className="rounded-md px-2 py-2 text-zinc-700 sm:px-3 hover:bg-zinc-100"
              >
                アプリ一覧
              </Link>
              <Link
                href="/posts"
                className="rounded-md px-2 py-2 text-zinc-700 sm:px-3 hover:bg-zinc-100"
              >
                投稿一覧
              </Link>
              <Link
                href="/posts/new"
                className="rounded-md bg-red-600 px-3 py-2 text-white hover:bg-red-700"
              >
                投稿する
              </Link>
              <Suspense>
                <AccountMenu />
              </Suspense>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6">
          {children}
        </main>

        <footer className="border-t border-zinc-200 bg-white">
          <div className="mx-auto max-w-4xl space-y-2 px-4 py-6 text-xs leading-relaxed text-zinc-500">
            <p>
              投稿は利用者の体験談であり、内容の正確性を保証するものではありません。
              個人を特定できる情報（本名・電話番号・住所・SNSアカウントなど）の書き込みは禁止です。
            </p>
            <nav className="flex gap-4">
              <Link href="/terms" className="hover:underline">
                利用規約
              </Link>
              <Link href="/privacy" className="hover:underline">
                プライバシーポリシー
              </Link>
              <Link href="/contact" className="hover:underline">
                お問い合わせ
              </Link>
            </nav>
            <p>© {SITE_NAME}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
