import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 py-12 text-center">
      <h1 className="text-xl font-bold">ページが見つかりません</h1>
      <p className="text-sm text-zinc-600">
        投稿が削除されたか、URL が間違っている可能性があります。
      </p>
      <Link href="/" className="inline-block text-sm font-bold text-red-600 hover:underline">
        トップへ戻る
      </Link>
    </div>
  );
}
