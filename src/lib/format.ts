import type { BodyType, Gender } from "@/generated/prisma/enums";
import { bodyTypeLabels, genderLabels } from "./labels";
import { prefectureName } from "./prefectures";

const dateTimeFormatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

/** 2026/12/22 15:04 形式（日本時間） */
export function formatDateTime(date: Date): string {
  return dateTimeFormatter.format(date);
}

const yearMonthFormatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "long",
});

/**
 * 年齢は投稿時点の値しか分からないため、いつ時点の年齢かを添えて表示する。
 * 例：28歳（2026年12月時点）
 */
export function formatAgeAt(age: number, at: Date): string {
  return `${age}歳（${yearMonthFormatter.format(at)}時点）`;
}

/** 相手の特徴の一覧。例：["女性", "東京都", "28歳（2026年12月時点）", "160cm"] */
export function partnerTraits(post: {
  partnerGender: Gender;
  partnerPrefecture: number | null;
  partnerAge: number | null;
  partnerHeight: number | null;
  partnerBodyType: BodyType | null;
  createdAt: Date;
}): string[] {
  return [
    genderLabels[post.partnerGender],
    prefectureName(post.partnerPrefecture),
    post.partnerAge !== null ? formatAgeAt(post.partnerAge, post.createdAt) : null,
    post.partnerHeight !== null ? `${post.partnerHeight}cm` : null,
    post.partnerBodyType !== null ? bodyTypeLabels[post.partnerBodyType] : null,
  ].filter((trait): trait is string => trait !== null);
}

/** 2 ページ目以降のタイトルに付ける「（2ページ目）」 */
export function pageSuffix(page: number): string {
  return page > 1 ? `（${page}ページ目）` : "";
}

/** 改行や連続する空白をまとめて、max 文字で切り詰める（ディスクリプション用） */
export function summarize(text: string, max: number): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max)}…` : flat;
}
