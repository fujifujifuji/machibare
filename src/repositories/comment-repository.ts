import "server-only";
import { prisma } from "./client";

export type CommentItem = {
  id: number;
  body: string;
  nickname: string;
  createdAt: Date;
};

export type CreateCommentInput = {
  postId: number;
  body: string;
  nickname: string | null;
};

/** 投稿に付いた公開中のコメントを古い順に取得 */
export async function findPublishedCommentsByPostId(
  postId: number,
): Promise<CommentItem[]> {
  return prisma.comment.findMany({
    where: { postId, status: "PUBLISHED" },
    select: { id: true, body: true, nickname: true, createdAt: true },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });
}

/** コメントを作成 */
export async function createComment(input: CreateCommentInput): Promise<void> {
  const { nickname, ...rest } = input;
  await prisma.comment.create({
    data: { ...rest, ...(nickname ? { nickname } : {}) },
  });
}
