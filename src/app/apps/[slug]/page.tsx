import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/pagination";
import { PostList } from "@/components/post-list";
import { PostSearchForm } from "@/components/post-search-form";
import { categoryLabels, isTroubleCategory } from "@/lib/labels";
import { getPage, getParam } from "@/lib/search-params";
import { findAppBySlug } from "@/repositories/app-repository";
import { searchPosts } from "@/repositories/post-repository";

export async function generateMetadata({
  params,
}: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const app = await findAppBySlug(slug);
  if (!app) return {};
  return {
    title: `${app.name}の詐欺・業者・美人局情報`,
    description: `${app.name}で遭遇した詐欺・業者・美人局などのトラブル情報の一覧です。`,
  };
}

export default async function AppPostsPage({
  params,
  searchParams,
}: PageProps<"/apps/[slug]">) {
  const { slug } = await params;
  const app = await findAppBySlug(slug);
  if (!app) notFound();

  const query = await searchParams;
  const categoryParam = getParam(query, "category");
  const category = isTroubleCategory(categoryParam) ? categoryParam : undefined;
  const keyword = getParam(query, "q");
  const result = await searchPosts(
    { appId: app.id, category, keyword },
    getPage(query),
  );

  const basePath = `/apps/${app.slug}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-xl font-bold">
          {app.name}の{category ? categoryLabels[category] : "トラブル"}情報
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
      <PostSearchForm action={basePath} defaults={{ category, q: keyword }} />
      <PostList
        posts={result.items}
        emptyMessage={`${app.name}の投稿はまだありません。`}
      />
      <Pagination
        basePath={basePath}
        query={{ category, q: keyword }}
        page={result.page}
        totalPages={result.totalPages}
      />
    </div>
  );
}
