import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CategoryBadge } from "@/components/category-badge";
import { formatAgeAt, formatDateTime, partnerTraits, summarize } from "@/lib/format";
import {
  appDisplayName,
  bodyTypeLabels,
  drinkingLabels,
  genderLabels,
  metLabel,
  postHeading,
  smokingLabels,
} from "@/lib/labels";
import { prefectureName } from "@/lib/prefectures";
import { parseId } from "@/lib/search-params";
import { findPublishedCommentsByPostId } from "@/repositories/comment-repository";
import { findPublishedPostById } from "@/repositories/post-repository";
import { CommentForm } from "./comment-form";

async function getPost(idParam: string) {
  const id = parseId(idParam);
  return id ? findPublishedPostById(id) : null;
}

export async function generateMetadata({
  params,
}: PageProps<"/posts/[id]">): Promise<Metadata> {
  const post = await getPost((await params).id);
  if (!post) return {};
  const heading = postHeading(post);
  const traits = partnerTraits(post);
  const about = traits.length > 0 ? `（${traits.join("・")}）` : "";
  return {
    title: heading,
    description: summarize(`${heading}${about}の報告。${post.body}`, 120),
  };
}

export default async function PostDetailPage({ params }: PageProps<"/posts/[id]">) {
  const post = await getPost((await params).id);
  if (!post) notFound();
  const comments = await findPublishedCommentsByPostId(post.id);

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { name: "アプリ一覧", href: "/apps" },
          { name: post.app.name, href: `/apps/${post.app.slug}` },
          { name: postHeading(post), href: `/posts/${post.id}` },
        ]}
      />

      <article className="rounded-lg border border-zinc-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <CategoryBadge
            category={post.category}
            otherCategoryName={post.otherCategoryName}
          />
          <Link
            href={`/apps/${post.app.slug}`}
            className="text-sm font-bold text-zinc-600 hover:underline"
          >
            {appDisplayName(post.app, post.otherAppName)}
          </Link>
        </div>
        <h1 className="mt-2 text-xl font-bold leading-snug">{postHeading(post)}</h1>

        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          {post.partnerName && (
            <>
              <dt className="text-zinc-500">相手の名前</dt>
              <dd className="font-medium">{post.partnerName}</dd>
            </>
          )}
          <dt className="text-zinc-500">相手の性別</dt>
          <dd className="font-medium">{genderLabels[post.partnerGender]}</dd>
          {post.partnerPrefecture !== null && (
            <>
              <dt className="text-zinc-500">都道府県</dt>
              <dd className="font-medium">{prefectureName(post.partnerPrefecture)}</dd>
            </>
          )}
          {post.partnerAge !== null && (
            <>
              <dt className="text-zinc-500">相手の年齢</dt>
              <dd className="font-medium">
                {formatAgeAt(post.partnerAge, post.createdAt)}
              </dd>
            </>
          )}
          {post.partnerHeight !== null && (
            <>
              <dt className="text-zinc-500">相手の身長</dt>
              <dd className="font-medium">{post.partnerHeight}cm</dd>
            </>
          )}
          {post.partnerBodyType !== null && (
            <>
              <dt className="text-zinc-500">相手の体型</dt>
              <dd className="font-medium">{bodyTypeLabels[post.partnerBodyType]}</dd>
            </>
          )}
          {post.partnerOccupation && (
            <>
              <dt className="text-zinc-500">相手の職業</dt>
              <dd className="font-medium">{post.partnerOccupation}</dd>
            </>
          )}
          {post.partnerDrinking !== null && (
            <>
              <dt className="text-zinc-500">飲酒</dt>
              <dd className="font-medium">{drinkingLabels[post.partnerDrinking]}</dd>
            </>
          )}
          {post.partnerSmoking !== null && (
            <>
              <dt className="text-zinc-500">喫煙</dt>
              <dd className="font-medium">{smokingLabels[post.partnerSmoking]}</dd>
            </>
          )}
          {post.partnerMemberId && (
            <>
              <dt className="text-zinc-500">会員番号</dt>
              <dd className="break-all font-medium">{post.partnerMemberId}</dd>
            </>
          )}
          <dt className="text-zinc-500">会ったか</dt>
          <dd className="font-medium">{metLabel(post.met)}</dd>
          {post.area && (
            <>
              <dt className="text-zinc-500">市区町村など</dt>
              <dd className="font-medium">{post.area}</dd>
            </>
          )}
          <dt className="text-zinc-500">投稿者</dt>
          <dd>{post.nickname}</dd>
          <dt className="text-zinc-500">投稿日時</dt>
          <dd>
            <time dateTime={post.createdAt.toISOString()}>
              {formatDateTime(post.createdAt)}
            </time>
          </dd>
        </dl>

        <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed">
          {post.body}
        </p>

        <div className="mt-5 border-t border-zinc-100 pt-3 text-right">
          <Link
            href={`/posts/${post.id}/report`}
            className="text-xs text-zinc-500 hover:text-red-600 hover:underline"
          >
            この投稿を通報する
          </Link>
        </div>
      </article>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">
          コメント
          <span className="ml-2 text-sm font-normal text-zinc-500">
            {comments.length}件
          </span>
        </h2>
        {comments.length > 0 ? (
          <ol className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
            {comments.map((comment, index) => (
              <li key={comment.id} className="px-4 py-3">
                <div className="flex flex-wrap gap-x-3 text-xs text-zinc-500">
                  <span className="font-bold text-zinc-700">
                    {index + 1}. {comment.nickname}
                  </span>
                  <time dateTime={comment.createdAt.toISOString()}>
                    {formatDateTime(comment.createdAt)}
                  </time>
                </div>
                <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed">
                  {comment.body}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-zinc-500">まだコメントはありません。</p>
        )}
        <CommentForm postId={post.id} />
      </section>
    </div>
  );
}
