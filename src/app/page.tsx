import Link from "next/link";
import { connection } from "next/server";
import { PostList } from "@/components/post-list";
import { PostSearchForm } from "@/components/post-search-form";
import { categoryDescriptions, categoryLabels, categoryOrder } from "@/lib/labels";
import { findAllApps } from "@/repositories/app-repository";
import { findLatestPosts } from "@/repositories/post-repository";

export default async function Home() {
  await connection();
  const [apps, latestPosts] = await Promise.all([
    findAllApps(),
    findLatestPosts(10),
  ]);

  return (
    <div className="space-y-8">
      <section className="rounded-xl bg-zinc-900 px-6 py-8 text-white">
        <h1 className="text-xl font-black leading-snug sm:text-2xl">
          マッチングアプリの詐欺・業者・美人局を
          <br className="sm:hidden" />
          みんなで共有して被害を防ぐ
        </h1>
        <p className="mt-2 text-sm text-zinc-300">
          あなたが遭遇したトラブルの情報が、次の誰かの被害を防ぎます。
        </p>
        <Link
          href="/posts/new"
          className="mt-4 inline-block rounded-md bg-red-600 px-5 py-2.5 text-sm font-bold hover:bg-red-500"
        >
          トラブル情報を投稿する
        </Link>
      </section>

      <PostSearchForm action="/posts" apps={apps} defaults={{}} />

      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold">アプリから探す</h2>
          <Link href="/apps" className="text-sm font-bold text-red-600 hover:underline">
            アプリ一覧 →
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {apps.map((app) => (
            <li key={app.id}>
              <Link
                href={`/apps/${app.slug}`}
                className="block rounded-lg border border-zinc-200 bg-white px-3 py-3 text-center text-sm font-bold hover:border-zinc-400"
              >
                {app.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">トラブルの種類から探す</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {categoryOrder.map((category) => (
            <li key={category}>
              <Link
                href={`/posts?category=${category}`}
                className="block rounded-lg border border-zinc-200 bg-white px-4 py-3 hover:border-zinc-400"
              >
                <span className="font-bold">{categoryLabels[category]}</span>
                <span className="mt-0.5 block text-xs text-zinc-500">
                  {categoryDescriptions[category]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold">新着のトラブル情報</h2>
          <Link href="/posts" className="text-sm font-bold text-red-600 hover:underline">
            もっと見る →
          </Link>
        </div>
        <PostList posts={latestPosts} />
      </section>
    </div>
  );
}
