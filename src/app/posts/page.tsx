import type { Metadata } from "next";
import { Pagination } from "@/components/pagination";
import { PostList } from "@/components/post-list";
import { PostSearchForm } from "@/components/post-search-form";
import { categoryLabels, isTroubleCategory } from "@/lib/labels";
import { getPage, getParam } from "@/lib/search-params";
import { findAllApps, findAppBySlug } from "@/repositories/app-repository";
import { searchPosts } from "@/repositories/post-repository";

export const metadata: Metadata = {
  title: "トラブル情報一覧",
};

export default async function PostsPage({ searchParams }: PageProps<"/posts">) {
  const params = await searchParams;
  const appSlug = getParam(params, "app");
  const categoryParam = getParam(params, "category");
  const category = isTroubleCategory(categoryParam) ? categoryParam : undefined;
  const keyword = getParam(params, "q");
  const page = getPage(params);

  const [apps, app] = await Promise.all([
    findAllApps(),
    appSlug ? findAppBySlug(appSlug) : null,
  ]);
  // 存在しないアプリが指定されたら 0 件にする
  const appId = appSlug ? (app?.id ?? -1) : undefined;
  const result = await searchPosts({ appId, category, keyword }, page);

  const heading = [app?.name, category && categoryLabels[category]]
    .filter(Boolean)
    .join("・");

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">
        {heading ? `${heading}のトラブル情報` : "トラブル情報一覧"}
        <span className="ml-2 text-sm font-normal text-zinc-500">
          {result.total}件
        </span>
      </h1>
      <PostSearchForm
        action="/posts"
        apps={apps}
        defaults={{ app: app?.slug, category, q: keyword }}
      />
      <PostList
        posts={result.items}
        emptyMessage="条件に一致する投稿はありません。"
      />
      <Pagination
        basePath="/posts"
        query={{ app: app?.slug, category, q: keyword }}
        page={result.page}
        totalPages={result.totalPages}
      />
    </div>
  );
}
