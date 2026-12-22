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
