import Link from "next/link";
import type { PostListItem } from "@/repositories/post-repository";
import { formatDateTime, partnerTraits } from "@/lib/format";
import { appDisplayName, metLabel } from "@/lib/labels";
import { CategoryBadge } from "./category-badge";

export function PostList({
  posts,
  emptyMessage = "まだ投稿はありません。",
}: {
  posts: PostListItem[];
  emptyMessage?: string;
}) {
  if (posts.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white">
      {posts.map((post) => (
        <li key={post.id}>
          <Link
            href={`/posts/${post.id}`}
            className="block px-4 py-3 transition-colors hover:bg-zinc-50"
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <CategoryBadge
                category={post.category}
                otherCategoryName={post.otherCategoryName}
              />
              <span className="text-sm font-bold text-zinc-900">
                {appDisplayName(post.app, post.otherAppName)}
              </span>
              {post.partnerName && (
                <span className="text-sm font-bold text-zinc-900">
                  「{post.partnerName}」
                </span>
              )}
              <span className="text-xs text-zinc-600">
                {partnerTraits(post).join("・")}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-700">
              {post.excerpt}
            </p>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-500">
              <span>{metLabel(post.met)}</span>
              {post.area && <span>{post.area}</span>}
              <span>コメント {post.commentCount}</span>
              <time dateTime={post.createdAt.toISOString()}>
                {formatDateTime(post.createdAt)}
              </time>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
