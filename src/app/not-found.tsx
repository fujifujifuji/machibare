import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  description: "お探しのページは見つかりませんでした。",
};

const links = [
  { href: "/posts", label: "トラブル情報一覧" },
  { href: "/apps", label: "アプリ一覧" },
  { href: "/posts/new", label: "トラブル情報を投稿する" },
];

export default function NotFound() {
  return (
    <div className="space-y-6 rounded-lg border border-zinc-200 bg-white px-6 py-12 text-center">
      <div className="space-y-2">
        <p className="text-5xl font-black tracking-tight text-red-600">404</p>
        <h1 className="text-xl font-bold">ページが見つかりません</h1>
        <p className="text-sm leading-relaxed text-zinc-600">
          お探しのページは、削除されたか、URL が間違っている可能性があります。
          <br className="hidden sm:inline" />
          投稿は、通報などにより非表示になることがあります。
        </p>
      </div>

      <Link
        href="/"
        className="inline-block rounded-md bg-red-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-700"
      >
        トップへ戻る
      </Link>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-zinc-700 underline hover:text-red-600">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-xs text-zinc-500">
        リンク切れを見つけた場合は、
        <Link href="/contact?type=BUG" className="underline hover:text-red-600">
          お問い合わせ
        </Link>
        からお知らせください。
      </p>
    </div>
  );
}
