import { z } from "zod";
import {
  BodyType,
  Gender,
  Habit,
  InquiryType,
  ReportReason,
  TroubleCategory,
} from "@/generated/prisma/enums";
import { PREFECTURE_COUNT } from "./prefectures";

/** 空文字・空白のみを null にする */
const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label}は${max}文字以内で入力してください`)
    .transform((value) => (value === "" ? null : value));

/** 空欄は null、入力があれば min〜max の整数 */
const optionalInt = (min: number, max: number, message: string) =>
  z
    .string()
    .trim()
    .transform((value) => (value === "" ? null : Number(value)))
    .pipe(z.number().int(message).min(min, message).max(max, message).nullable());

/** 空欄は null、選択があれば enum の値 */
const optionalEnum = <T extends Record<string, string>>(values: T, message: string) =>
  z
    .string()
    .trim()
    .transform((value) => (value === "" ? null : value))
    .pipe(z.enum(values, { error: message }).nullable());

export const postSchema = z.object({
  appId: z.coerce
    .number({ error: "アプリを選択してください" })
    .int()
    .positive("アプリを選択してください"),
  /** アプリで「その他」を選んだときだけ必須（アクション側で確認する） */
  otherAppName: optionalText(50, "アプリ名"),
  category: z.enum(TroubleCategory, { error: "トラブルの種類を選択してください" }),
  otherCategoryName: optionalText(50, "トラブルの内容"),
  body: z
    .string()
    .trim()
    .min(10, "内容は10文字以上で入力してください")
    .max(5000, "内容は5000文字以内で入力してください"),
  partnerName: optionalText(50, "相手の名前"),
  partnerGender: z.enum(Gender, { error: "相手の性別を選択してください" }),
  met: z
    .enum(["yes", "no"], { error: "実際に会ったかどうかを選択してください" })
    .transform((value) => value === "yes"),
  partnerPrefecture: optionalInt(1, PREFECTURE_COUNT, "都道府県を選択してください"),
  partnerAge: optionalInt(18, 99, "年齢は18〜99の数字で入力してください"),
  partnerHeight: optionalInt(100, 250, "身長は100〜250の数字（cm）で入力してください"),
  partnerBodyType: optionalEnum(BodyType, "体型を選択してください"),
  partnerOccupation: optionalText(50, "職業"),
  partnerDrinking: optionalEnum(Habit, "飲酒を選択してください"),
  partnerSmoking: optionalEnum(Habit, "喫煙を選択してください"),
  partnerMemberId: optionalText(50, "会員番号"),
  area: optionalText(50, "市区町村など"),
  nickname: optionalText(30, "ニックネーム"),
});

export const postIdSchema = z.coerce.number().int().positive().max(2_147_483_647);

export const commentSchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, "コメントを入力してください")
    .max(2000, "コメントは2000文字以内で入力してください"),
  nickname: optionalText(30, "ニックネーム"),
});

export const reportSchema = z.object({
  reason: z.enum(ReportReason, { error: "通報の理由を選択してください" }),
  detail: optionalText(1000, "詳細"),
});

export const inquirySchema = z.object({
  type: z.enum(InquiryType, { error: "お問い合わせの種類を選択してください" }),
  name: z
    .string()
    .trim()
    .min(1, "お名前を入力してください")
    .max(50, "お名前は50文字以内で入力してください"),
  email: z
    .string()
    .trim()
    .min(1, "メールアドレスを入力してください")
    .max(254, "メールアドレスが長すぎます")
    .pipe(z.email("メールアドレスの形式が正しくありません")),
  body: z
    .string()
    .trim()
    .min(1, "お問い合わせ内容を入力してください")
    .max(5000, "お問い合わせ内容は5000文字以内で入力してください"),
});

/** フォームの送信値を文字列として取り出す（ファイルなどは空文字） */
export function formValues<K extends string>(
  formData: FormData,
  keys: readonly K[],
): Record<K, string> {
  return Object.fromEntries(
    keys.map((key) => {
      const value = formData.get(key);
      return [key, typeof value === "string" ? value : ""];
    }),
  ) as Record<K, string>;
}

export type FieldErrors = Partial<Record<string, string[]>>;

export type FormState<K extends string = string> = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: FieldErrors;
  values?: Partial<Record<K, string>>;
};
