import "server-only";
import { cache } from "react";
import type { Prisma } from "@/generated/prisma/client";
import type { BodyType, Gender, Habit, TroubleCategory } from "@/generated/prisma/enums";
import { prisma } from "./client";
import type { AppSummary } from "./app-repository";

export type PostListItem = {
  id: number;
  category: TroubleCategory;
  /** 種類で「その他」を選んだときの内容 */
  otherCategoryName: string | null;
  /** アプリで「その他」を選んだときのアプリ名 */
  otherAppName: string | null;
  partnerName: string | null;
  partnerGender: Gender;
  /** 都道府県コード（1〜47） */
  partnerPrefecture: number | null;
  /** 投稿時点の年齢 */
  partnerAge: number | null;
  /** 身長（cm） */
  partnerHeight: number | null;
  partnerBodyType: BodyType | null;
  partnerOccupation: string | null;
  partnerDrinking: Habit | null;
  partnerSmoking: Habit | null;
  /** アプリの会員番号・ID */
  partnerMemberId: string | null;
  /** 実際に会ったかどうか */
  met: boolean;
  area: string | null;
  /** 本文の冒頭 */
  excerpt: string;
  createdAt: Date;
  app: AppSummary;
  commentCount: number;
};

export type PostDetail = PostListItem & {
  body: string;
  nickname: string;
};

export type PostSearchCondition = {
  appId?: number;
  category?: TroubleCategory;
};

export type PostPage = {
  items: PostListItem[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
};

export type CreatePostInput = {
  appId: number;
  otherAppName: string | null;
  category: TroubleCategory;
  otherCategoryName: string | null;
  body: string;
  partnerName: string | null;
  partnerGender: Gender;
  partnerPrefecture: number | null;
  partnerAge: number | null;
  partnerHeight: number | null;
  partnerBodyType: BodyType | null;
  partnerOccupation: string | null;
  partnerDrinking: Habit | null;
  partnerSmoking: Habit | null;
  partnerMemberId: string | null;
  met: boolean;
  area: string | null;
  nickname: string | null;
};

const EXCERPT_LENGTH = 80;

const listSelect = {
  id: true,
  category: true,
  otherCategoryName: true,
  otherAppName: true,
  body: true,
  partnerName: true,
  partnerGender: true,
  partnerPrefecture: true,
  partnerAge: true,
  partnerHeight: true,
  partnerBodyType: true,
  partnerOccupation: true,
  partnerDrinking: true,
  partnerSmoking: true,
  partnerMemberId: true,
  met: true,
  area: true,
  createdAt: true,
  app: { select: { id: true, slug: true, name: true } },
  _count: { select: { comments: { where: { status: "PUBLISHED" } } } },
} as const satisfies Prisma.PostSelect;

type ListRow = Prisma.PostGetPayload<{ select: typeof listSelect }>;

function toExcerpt(body: string): string {
  const text = body.replace(/\s+/g, " ").trim();
  return text.length > EXCERPT_LENGTH ? `${text.slice(0, EXCERPT_LENGTH)}…` : text;
}

function toListItem({ _count, body, ...row }: ListRow): PostListItem {
  return { ...row, excerpt: toExcerpt(body), commentCount: _count.comments };
}

function buildWhere(condition: PostSearchCondition): Prisma.PostWhereInput {
  return {
    status: "PUBLISHED",
    appId: condition.appId,
    category: condition.category,
  };
}

/** 公開中の投稿を新着順にページ単位で取得 */
export async function searchPosts(
  condition: PostSearchCondition,
  page: number,
  perPage = 20,
): Promise<PostPage> {
  const where = buildWhere(condition);
  const currentPage = Math.max(1, Math.floor(page));
  const [rows, total] = await Promise.all([
    prisma.post.findMany({
      where,
      select: listSelect,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (currentPage - 1) * perPage,
      take: perPage,
    }),
    prisma.post.count({ where }),
  ]);
  return {
    items: rows.map(toListItem),
    total,
    page: currentPage,
    perPage,
    totalPages: Math.max(1, Math.ceil(total / perPage)),
  };
}

/** 公開中の新着投稿 */
export async function findLatestPosts(limit: number): Promise<PostListItem[]> {
  const rows = await prisma.post.findMany({
    where: { status: "PUBLISHED" },
    select: listSelect,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: limit,
  });
  return rows.map(toListItem);
}

/** 公開中の投稿を 1 件取得 */
export const findPublishedPostById = cache(
  async (id: number): Promise<PostDetail | null> => {
    const row = await prisma.post.findFirst({
      where: { id, status: "PUBLISHED" },
      select: { ...listSelect, nickname: true },
    });
    return row ? { ...toListItem(row), body: row.body, nickname: row.nickname } : null;
  },
);

/** 公開中の投稿が存在するか */
export async function existsPublishedPost(id: number): Promise<boolean> {
  const count = await prisma.post.count({ where: { id, status: "PUBLISHED" } });
  return count > 0;
}

/** 投稿を作成して id を返す */
export async function createPost(input: CreatePostInput): Promise<number> {
  const { nickname, ...rest } = input;
  const post = await prisma.post.create({
    data: { ...rest, ...(nickname ? { nickname } : {}) },
    select: { id: true },
  });
  return post.id;
}
