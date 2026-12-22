import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { findAllAppsWithPostCount } from "@/repositories/app-repository";

export const metadata: Metadata = {
  title: "アプリ一覧",
  description:
    "マッチングアプリ・出会い系アプリごとに、詐欺・業者・美人局などのトラブル情報を探せます。",
};

export default async function AppsPage() {
  await connection();
  const apps = await findAllAppsWithPostCount();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">アプリ一覧</h1>
        <p className="mt-1 text-sm text-zinc-500">
          アプリを選ぶと、そのアプリで報告されたトラブル情報を見られます。
        </p>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {apps.map((app) => (
          <li key={app.id}>
            <Link
              href={`/apps/${app.slug}`}
              className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-3 hover:border-zinc-400"
            >
              <span className="font-bold">{app.name}</span>
              <span className="text-sm text-zinc-500">
                {app.postCount}件
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
