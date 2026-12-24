import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { appGroupLabels, appGroupOrder } from "@/lib/labels";
import { findAllAppsWithPostCount } from "@/repositories/app-repository";

export const metadata: Metadata = {
  title: "アプリ一覧",
  description:
    "Tinder、Pairs、タップルなどのマッチングアプリ、シュガーダディ、ペイターズなどのパパ活アプリ、X・Instagram などの SNS ごとに、詐欺・業者・美人局などのトラブル情報を探せます。",
};

export default async function AppsPage() {
  await connection();
  const apps = await findAllAppsWithPostCount();
  const sections = appGroupOrder
    .map((group) => ({
      group,
      apps: apps.filter((app) => app.group === group),
    }))
    .filter((section) => section.apps.length > 0);

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ name: "アプリ一覧", href: "/apps" }]} />
      <div>
        <h1 className="text-xl font-bold">アプリ一覧</h1>
        <p className="mt-1 text-sm text-zinc-500">
          アプリを選ぶと、そのアプリで報告されたトラブル情報を見られます。
        </p>
      </div>
      {sections.map((section) => (
        <section
          key={section.group}
          aria-labelledby={`group-${section.group}`}
          className="space-y-2"
        >
          <h2 id={`group-${section.group}`} className="text-lg font-bold">
            {appGroupLabels[section.group]}
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {section.apps.map((app) => (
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
        </section>
      ))}
    </div>
  );
}
