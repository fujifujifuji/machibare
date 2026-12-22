import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { notFound } from "next/navigation";
import { postHeading } from "@/lib/labels";
import { parseId } from "@/lib/search-params";
import { findPublishedPostById } from "@/repositories/post-repository";
import { ReportForm } from "./report-form";

export const metadata: Metadata = {
  title: "投稿を通報する",
  description:
    "個人情報の書き込みや誹謗中傷など、問題のある投稿を運営に通報するページです。",
  robots: { index: false },
};

export default async function ReportPage({
  params,
}: PageProps<"/posts/[id]/report">) {
  const id = parseId((await params).id);
  const post = id ? await findPublishedPostById(id) : null;
  if (!post) notFound();

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[
          { name: "アプリ一覧", href: "/apps" },
          { name: post.app.name, href: `/apps/${post.app.slug}` },
          { name: postHeading(post), href: `/posts/${post.id}` },
          { name: "通報する", href: `/posts/${post.id}/report` },
        ]}
      />
      <h1 className="text-xl font-bold">投稿を通報する</h1>
      <p className="text-sm text-zinc-600">
        対象の投稿：
        <Link href={`/posts/${post.id}`} className="font-bold hover:underline">
          {postHeading(post)}
        </Link>
      </p>
      <ReportForm postId={post.id} />
    </div>
  );
}
