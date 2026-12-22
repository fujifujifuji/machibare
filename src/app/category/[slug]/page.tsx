import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Pagination } from "@/components/pagination";
import { PostList } from "@/components/post-list";
import { pageSuffix } from "@/lib/format";
import {
  categoryDescriptions,
  categoryFromSlug,
  categoryLabels,
  categoryPath,
} from "@/lib/labels";
import { getPage } from "@/lib/search-params";
import { searchPosts } from "@/repositories/post-repository";

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/category/[slug]">): Promise<Metadata> {
  const category = categoryFromSlug((await params).slug);
  if (!category) return {};
  const label = categoryLabels[category];
  const page = getPage(await searchParams);
  return {
    title: `マッチングアプリの${label}情報${pageSuffix(page)}`,
    description: `マッチングアプリ・出会い系で報告された${label}（${categoryDescriptions[category]}）のトラブル情報の一覧です。`,
  };
}

export default async function CategoryPostsPage({
  params,
  searchParams,
}: PageProps<"/category/[slug]">) {
  const category = categoryFromSlug((await params).slug);
  if (!category) notFound();

  const label = categoryLabels[category];
  const basePath = categoryPath(category);
  const result = await searchPosts({ category }, getPage(await searchParams));

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[
          { name: "トラブル情報一覧", href: "/posts" },
          { name: label, href: basePath },
        ]}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold">
            {label}の情報
            <span className="ml-2 text-sm font-normal text-zinc-500">
              {result.total}件
            </span>
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {categoryDescriptions[category]}
          </p>
        </div>
        <Link
          href="/posts/new"
          className="text-sm font-bold text-red-600 hover:underline"
        >
          トラブルを投稿する →
        </Link>
      </div>
      <PostList posts={result.items} emptyMessage={`${label}の投稿はまだありません。`} />
      <Pagination
        basePath={basePath}
        query={{}}
        page={result.page}
        totalPages={result.totalPages}
      />
    </div>
  );
}
