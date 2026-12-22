"use server";

import { after } from "next/server";
import { z } from "zod";
import { inquiryTypeLabels } from "@/lib/labels";
import { escapeSlack, notifySlack, truncate } from "@/lib/slack";
import { formValues, inquirySchema, type FormState } from "@/lib/validation";
import { createInquiry } from "@/repositories/inquiry-repository";

const inquiryFields = ["type", "name", "email", "body"] as const;
export type InquiryField = (typeof inquiryFields)[number];

/** 運営に問い合わせる */
export async function createInquiryAction(
  _prev: FormState<InquiryField>,
  formData: FormData,
): Promise<FormState<InquiryField>> {
  const values = formValues(formData, inquiryFields);
  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "入力内容を確認してください。",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const inquiry = parsed.data;
  let inquiryId: number;
  try {
    inquiryId = await createInquiry(inquiry);
  } catch (error) {
    console.error("createInquiryAction failed", error);
    return {
      status: "error",
      message: "送信に失敗しました。時間をおいて再度お試しください。",
      values,
    };
  }

  after(() =>
    notifySlack(
      [
        `:envelope: *お問い合わせ #${inquiryId}*（${inquiryTypeLabels[inquiry.type]}）`,
        `お名前：${escapeSlack(inquiry.name ?? "（未入力）")}`,
        `メール：${escapeSlack(inquiry.email ?? "（未入力）")}`,
        "",
        escapeSlack(truncate(inquiry.body, 2000)),
      ].join("\n"),
    ),
  );

  return {
    status: "success",
    message: "お問い合わせを受け付けました。内容を確認のうえ、必要に応じてご連絡します。",
  };
}
