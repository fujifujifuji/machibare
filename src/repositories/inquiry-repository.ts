import "server-only";
import type { InquiryType } from "@/generated/prisma/enums";
import { prisma } from "./client";

export type CreateInquiryInput = {
  type: InquiryType;
  name: string | null;
  email: string | null;
  body: string;
};

/** 問い合わせを登録して id を返す */
export async function createInquiry(input: CreateInquiryInput): Promise<number> {
  const inquiry = await prisma.inquiry.create({ data: input, select: { id: true } });
  return inquiry.id;
}
