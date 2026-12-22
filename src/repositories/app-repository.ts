import "server-only";
import { cache } from "react";
import { prisma } from "./client";

export type AppSummary = {
  id: number;
  slug: string;
  name: string;
};

const appSelect = { id: true, slug: true, name: true } as const;

/** アプリ一覧（表示順） */
export const findAllApps = cache(async (): Promise<AppSummary[]> => {
  return prisma.app.findMany({
    select: appSelect,
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
});

/** slug からアプリを 1 件取得 */
export const findAppBySlug = cache(
  async (slug: string): Promise<AppSummary | null> => {
    return prisma.app.findUnique({ where: { slug }, select: appSelect });
  },
);

/** id からアプリを 1 件取得 */
export async function findAppById(id: number): Promise<AppSummary | null> {
  return prisma.app.findUnique({ where: { id }, select: appSelect });
}

export type AppWithPostCount = AppSummary & { postCount: number };

/** アプリ一覧（表示順）と、各アプリの公開中の投稿数 */
export async function findAllAppsWithPostCount(): Promise<AppWithPostCount[]> {
  const apps = await prisma.app.findMany({
    select: {
      ...appSelect,
      _count: { select: { posts: { where: { status: "PUBLISHED" } } } },
    },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return apps.map(({ _count, ...app }) => ({
    ...app,
    postCount: _count.posts,
  }));
}
