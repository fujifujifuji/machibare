import "server-only";
import type { ReportReason } from "@/generated/prisma/enums";
import { prisma } from "./client";

export type CreateReportInput = {
  postId: number;
  reason: ReportReason;
  detail: string | null;
};

/** 投稿への通報を登録 */
export async function createReport(input: CreateReportInput): Promise<void> {
  await prisma.report.create({ data: input });
}
