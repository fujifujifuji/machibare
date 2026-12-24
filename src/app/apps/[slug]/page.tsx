import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Pagination } from "@/components/pagination";
import { PostList } from "@/components/post-list";
import { pageSuffix } from "@/lib/format";
import { getPage } from "@/lib/search-params";
import { type AppDetail, findAppDetailBySlug } from "@/repositories/app-repository";
import { searchPosts } from "@/repositories/post-repository";

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = await findAppDetailBySlug((await params).slug);
  if (!app) return {};
  const page = getPage(await searchParams);
  return {
    title: `${app.name}の詐欺・業者・美人局情報${pageSuffix(page)}`,
    description: `${app.name}で遭遇した詐欺・業者・美人局・勧誘などのトラブル情報の一覧です。被害にあう前に、同じ相手や手口の報告がないか確認できます。`,
  };
}

export default async function AppPostsPage({
  params,
  searchParams,
}: PageProps<"/apps/[slug]">) {
  const app = await findAppDetailBySlug((await params).slug);
  if (!app) notFound();

  const basePath = `/apps/${app.slug}`;
  const result = await searchPosts({ appId: app.id }, getPage(await searchParams));

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[
          { name: "アプリ一覧", href: "/apps" },
          { name: app.name, href: basePath },
        ]}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-xl font-bold">
          {app.name}のトラブル情報
          <span className="ml-2 text-sm font-normal text-zinc-500">
            {result.total}件
          </span>
        </h1>
        <Link
          href={`/posts/new?app=${app.slug}`}
          className="text-sm font-bold text-red-600 hover:underline"
        >
          {app.name}のトラブルを投稿する →
        </Link>
      </div>
      <PostList
        posts={result.items}
        emptyMessage={`${app.name}の投稿はまだありません。`}
      />
      <Pagination
        basePath={basePath}
        query={{}}
        page={result.page}
        totalPages={result.totalPages}
      />
      <AppProfile app={app} />
    </div>
  );
}

/** アプリの紹介（運営会社・公式サイト・紹介文）。何も登録されていなければ出さない */
function AppProfile({ app }: { app: AppDetail }) {
  if (!app.description && !app.company && !app.officialUrl) return null;

  return (
    <section
      aria-labelledby="app-profile"
      className="space-y-3 rounded-lg border border-zinc-200 bg-white p-5"
    >
      <h2 id="app-profile" className="text-lg font-bold">
        {app.name}とは
      </h2>
      {app.description && (
        <p className="text-sm leading-relaxed text-zinc-700">{app.description}</p>
      )}
      {(app.company || app.officialUrl) && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          {app.company && (
            <>
              <dt className="text-zinc-500">運営会社</dt>
              <dd>{app.company}</dd>
            </>
          )}
          {app.officialUrl && (
            <>
              <dt className="text-zinc-500">公式サイト</dt>
              <dd className="break-all">
                <a
                  href={app.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-red-600 hover:underline"
                >
                  {app.officialUrl}
                </a>
              </dd>
            </>
          )}
        </dl>
      )}
      <p className="text-xs text-zinc-500">
        最新の情報や利用条件は、公式サイトで確認してください。
      </p>
    </section>
  );
}
