"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import { findAppById } from "@/repositories/app-repository";
import { createComment } from "@/repositories/comment-repository";
import { createPost, existsPublishedPost } from "@/repositories/post-repository";
import { createReport } from "@/repositories/report-repository";
import { OTHER_APP_SLUG, postHeading } from "@/lib/labels";
import { siteUrl } from "@/lib/site";
import { escapeSlack, notifySlack, truncate } from "@/lib/slack";
import {
  commentSchema,
  formValues,
  postIdSchema,
  postSchema,
  reportSchema,
  type FormState,
} from "@/lib/validation";

const SAVE_FAILED = "保存に失敗しました。時間をおいて再度お試しください。";

const postFields = [
  "appId",
  "otherAppName",
  "category",
  "otherCategoryName",
  "body",
  "partnerName",
  "partnerGender",
  "partnerPrefecture",
  "partnerAge",
  "partnerHeight",
  "partnerBodyType",
  "partnerOccupation",
  "partnerDrinking",
  "partnerSmoking",
  "partnerMemberId",
  "met",
  "area",
  "nickname",
] as const;
export type PostField = (typeof postFields)[number];

/** トラブル情報を投稿する */
export async function createPostAction(
  _prev: FormState<PostField>,
  formData: FormData,
): Promise<FormState<PostField>> {
  const values = formValues(formData, postFields);
  const parsed = postSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "入力内容を確認してください。",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  let postId: number;
  try {
    const app = await findAppById(parsed.data.appId);
    if (!app) {
      return {
        status: "error",
        message: "入力内容を確認してください。",
        errors: { appId: ["アプリを選択してください"] },
        values,
      };
    }
    const isOtherApp = app.slug === OTHER_APP_SLUG;
    if (isOtherApp && !parsed.data.otherAppName) {
      return {
        status: "error",
        message: "入力内容を確認してください。",
        errors: { otherAppName: ["アプリ名を入力してください"] },
        values,
      };
    }
    const isOtherCategory = parsed.data.category === "OTHER";
    if (isOtherCategory && !parsed.data.otherCategoryName) {
      return {
        status: "error",
        message: "入力内容を確認してください。",
        errors: { otherCategoryName: ["トラブルの内容を入力してください"] },
        values,
      };
    }
    const input = {
      ...parsed.data,
      otherAppName: isOtherApp ? parsed.data.otherAppName : null,
      otherCategoryName: isOtherCategory ? parsed.data.otherCategoryName : null,
    };
    postId = await createPost(input);

    const id = postId;
    after(() =>
      notifySlack(
        [
          `:rotating_light: *新規投稿 #${id}*：${escapeSlack(postHeading({ ...input, app }))}`,
          siteUrl(`/posts/${id}`),
          "",
          escapeSlack(truncate(input.body, 500)),
        ].join("\n"),
      ),
    );
  } catch (error) {
    console.error("createPostAction failed", error);
    return { status: "error", message: SAVE_FAILED, values };
  }

  revalidatePath("/", "layout");
  redirect(`/posts/${postId}`);
}

/** フォームの hidden から投稿 id を取り出す（不正な値は null） */
function postIdFrom(formData: FormData): number | null {
  const parsed = postIdSchema.safeParse(formData.get("postId"));
  return parsed.success ? parsed.data : null;
}

const commentFields = ["body", "nickname"] as const;
export type CommentField = (typeof commentFields)[number];

/** 投稿にコメントする */
export async function createCommentAction(
  _prev: FormState<CommentField>,
  formData: FormData,
): Promise<FormState<CommentField>> {
  const values = formValues(formData, commentFields);
  const parsed = commentSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "入力内容を確認してください。",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const postId = postIdFrom(formData);
  try {
    if (postId === null || !(await existsPublishedPost(postId))) {
      return { status: "error", message: "投稿が見つかりません。", values };
    }
    await createComment({ postId, ...parsed.data });
  } catch (error) {
    console.error("createCommentAction failed", error);
    return { status: "error", message: SAVE_FAILED, values };
  }

  revalidatePath(`/posts/${postId}`);
  return { status: "success", message: "コメントを投稿しました。" };
}

const reportFields = ["reason", "detail"] as const;
export type ReportField = (typeof reportFields)[number];

/** 投稿を通報する */
export async function createReportAction(
  _prev: FormState<ReportField>,
  formData: FormData,
): Promise<FormState<ReportField>> {
  const values = formValues(formData, reportFields);
  const parsed = reportSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "入力内容を確認してください。",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const postId = postIdFrom(formData);
  try {
    if (postId === null || !(await existsPublishedPost(postId))) {
      return { status: "error", message: "投稿が見つかりません。", values };
    }
    await createReport({ postId, ...parsed.data });
  } catch (error) {
    console.error("createReportAction failed", error);
    return { status: "error", message: SAVE_FAILED, values };
  }

  return {
    status: "success",
    message: "通報を受け付けました。運営で内容を確認します。",
  };
}
