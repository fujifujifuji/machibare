import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Pagination } from "@/components/pagination";
import { PostList } from "@/components/post-list";
import { pageSuffix } from "@/lib/format";
import { getPage } from "@/lib/search-params";
import { searchPosts } from "@/repositories/post-repository";

export async function generateMetadata({
  searchParams,
}: PageProps<"/posts">): Promise<Metadata> {
  const page = getPage(await searchParams);
  return {
    title: `トラブル情報一覧${pageSuffix(page)}`,
    description:
      "マッチングアプリ・出会い系で報告された詐欺・業者・美人局・勧誘などのトラブル情報を新着順に掲載しています。",
  };
}

export default async function PostsPage({ searchParams }: PageProps<"/posts">) {
  const result = await searchPosts({}, getPage(await searchParams));

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ name: "トラブル情報一覧", href: "/posts" }]} />
      <h1 className="text-xl font-bold">
        トラブル情報一覧
        <span className="ml-2 text-sm font-normal text-zinc-500">
          {result.total}件
        </span>
      </h1>
      <PostList posts={result.items} />
      <Pagination
        basePath="/posts"
        query={{}}
        page={result.page}
        totalPages={result.totalPages}
      />
    </div>
  );
}
