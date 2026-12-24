"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Field, FormMessage, inputClass, submitClass } from "@/components/form-controls";
import { ImagePickerButton } from "@/components/image-picker-button";
import { submitWithoutReset } from "@/lib/form-submit";
import {
  OTHER_APP_SLUG,
  bodyTypeLabels,
  bodyTypeOrder,
  categoryDescriptions,
  categoryLabels,
  categoryOrder,
  drinkingLabels,
  genderLabels,
  genderOrder,
  habitOrder,
  smokingLabels,
} from "@/lib/labels";
import { prefectures } from "@/lib/prefectures";
import type { FormState } from "@/lib/validation";
import type { AppSummary } from "@/repositories/app-repository";
import { createPostAction, type PostField } from "../actions";

const initialState: FormState<PostField> = { status: "idle" };

function RequiredMark() {
  return (
    <span className="ml-1.5 rounded bg-red-600 px-1.5 py-0.5 text-[10px] text-white">
      必須
    </span>
  );
}

function ErrorList({ errors }: { errors?: string[] }) {
  return errors?.map((error) => (
    <p key={error} className="text-xs font-medium text-red-600">
      {error}
    </p>
  ));
}

export function PostForm({
  apps,
  defaultAppId,
}: {
  apps: AppSummary[];
  defaultAppId?: number;
}) {
  const [state, formAction, pending] = useActionState(
    createPostAction,
    initialState,
  );
  const values = state.values ?? {};
  const errors = state.errors ?? {};

  const [appId, setAppId] = useState(
    values.appId ?? defaultAppId?.toString() ?? "",
  );
  const isOtherApp =
    apps.find((app) => app.id.toString() === appId)?.slug === OTHER_APP_SLUG;
  const [category, setCategory] = useState(values.category ?? "");
  const isOtherCategory = category === "OTHER";

  return (
    <form
      action={formAction}
      onSubmit={submitWithoutReset(formAction)}
      className="grid gap-6 rounded-lg border border-zinc-200 bg-white p-5"
    >
      <FormMessage status={state.status} message={state.message} />

      <div className="grid gap-3">
        <Field label="アプリ" htmlFor="appId" required errors={errors.appId}>
          <select
            id="appId"
            name="appId"
            required
            value={appId}
            onChange={(event) => setAppId(event.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              選択してください
            </option>
            {apps.map((app) => (
              <option key={app.id} value={app.id}>
                {app.name}
              </option>
            ))}
          </select>
        </Field>
        {isOtherApp && (
          <Field
            label="アプリ名"
            htmlFor="otherAppName"
            required
            errors={errors.otherAppName}
          >
            <input
              id="otherAppName"
              name="otherAppName"
              required
              maxLength={50}
              defaultValue={values.otherAppName}
              placeholder="例：Omiai"
              className={inputClass}
            />
          </Field>
        )}
      </div>

      <fieldset className="grid gap-1.5">
        <legend className="mb-1.5 text-sm font-bold text-zinc-800">
          トラブルの種類
          <RequiredMark />
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {categoryOrder.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-start gap-2 rounded-md border border-zinc-200 px-3 py-2 has-[:checked]:border-red-500 has-[:checked]:bg-red-50"
            >
              <input
                type="radio"
                name="category"
                value={option}
                required
                checked={category === option}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-1 accent-red-600"
              />
              <span>
                <span className="text-sm font-bold">{categoryLabels[option]}</span>
                <span className="block text-xs text-zinc-500">
                  {categoryDescriptions[option]}
                </span>
              </span>
            </label>
          ))}
        </div>
        <ErrorList errors={errors.category} />
        {isOtherCategory && (
          <div className="mt-2">
            <Field
              label="トラブルの内容"
              htmlFor="otherCategoryName"
              required
              errors={errors.otherCategoryName}
            >
              <input
                id="otherCategoryName"
                name="otherCategoryName"
                required
                maxLength={50}
                defaultValue={values.otherCategoryName}
                placeholder="例：ドタキャン、ストーカー被害"
                className={inputClass}
              />
            </Field>
          </div>
        )}
      </fieldset>

      <fieldset className="grid gap-1.5">
        <legend className="mb-1.5 text-sm font-bold text-zinc-800">
          実際に会いましたか
          <RequiredMark />
        </legend>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["yes", "会った"],
              ["no", "会っていない"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm has-[:checked]:border-red-500 has-[:checked]:bg-red-50"
            >
              <input
                type="radio"
                name="met"
                value={value}
                required
                defaultChecked={values.met === value}
                className="accent-red-600"
              />
              {label}
            </label>
          ))}
        </div>
        <ErrorList errors={errors.met} />
      </fieldset>

      <section className="grid gap-4 rounded-md bg-zinc-50 p-4">
        <h2 className="text-sm font-bold text-zinc-800">相手の情報</h2>

        <fieldset className="grid gap-1.5">
          <legend className="mb-1.5 text-sm font-bold text-zinc-800">
            性別
            <RequiredMark />
          </legend>
          <div className="flex flex-wrap gap-2">
            {genderOrder.map((gender) => (
              <label
                key={gender}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm has-[:checked]:border-red-500 has-[:checked]:bg-red-50"
              >
                <input
                  type="radio"
                  name="partnerGender"
                  value={gender}
                  required
                  defaultChecked={values.partnerGender === gender}
                  className="accent-red-600"
                />
                {genderLabels[gender]}
              </label>
            ))}
          </div>
          <ErrorList errors={errors.partnerGender} />
        </fieldset>

        <Field
          label="プロフィール名"
          htmlFor="partnerName"
          hint="アプリ上の表示名"
          errors={errors.partnerName}
        >
          <input
            id="partnerName"
            name="partnerName"
            maxLength={50}
            defaultValue={values.partnerName}
            className={inputClass}
          />
        </Field>

        <Field
          label="都道府県"
          htmlFor="partnerPrefecture"
          errors={errors.partnerPrefecture}
        >
          <select
            id="partnerPrefecture"
            name="partnerPrefecture"
            defaultValue={values.partnerPrefecture ?? ""}
            className={inputClass}
          >
            <option value="">選択しない</option>
            {prefectures.map((name, index) => (
              <option key={name} value={index + 1}>
                {name}
              </option>
            ))}
          </select>
        </Field>
      </section>

      <section className="grid gap-4 rounded-md bg-zinc-50 p-4">
        <h2 className="text-sm font-bold text-zinc-800">
          詳細な条件
          <span className="ml-1.5 text-xs font-normal text-zinc-500">任意</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid content-start gap-1.5">
            <label htmlFor="partnerAge" className="text-sm font-bold text-zinc-800">
              年齢
            </label>
            <div className="flex items-center gap-2">
              <input
                id="partnerAge"
                name="partnerAge"
                type="number"
                inputMode="numeric"
                min={18}
                max={99}
                defaultValue={values.partnerAge}
                className={inputClass}
              />
              <span className="shrink-0 text-sm">歳</span>
            </div>
            <p className="text-xs text-zinc-500">
              プロフィール上の年齢。投稿した年月時点の年齢として表示されます
            </p>
            <ErrorList errors={errors.partnerAge} />
          </div>
          <div className="grid content-start gap-1.5">
            <label htmlFor="partnerHeight" className="text-sm font-bold text-zinc-800">
              身長
            </label>
            <div className="flex items-center gap-2">
              <input
                id="partnerHeight"
                name="partnerHeight"
                type="number"
                inputMode="numeric"
                min={100}
                max={250}
                defaultValue={values.partnerHeight}
                className={inputClass}
              />
              <span className="shrink-0 text-sm">cm</span>
            </div>
            <ErrorList errors={errors.partnerHeight} />
          </div>

          <Field label="体型" htmlFor="partnerBodyType" errors={errors.partnerBodyType}>
            <select
              id="partnerBodyType"
              name="partnerBodyType"
              defaultValue={values.partnerBodyType ?? ""}
              className={inputClass}
            >
              <option value="">選択しない</option>
              {bodyTypeOrder.map((bodyType) => (
                <option key={bodyType} value={bodyType}>
                  {bodyTypeLabels[bodyType]}
                </option>
              ))}
            </select>
          </Field>
          <Field
            label="職業"
            htmlFor="partnerOccupation"
            hint="例：会社員、看護師、経営者"
            errors={errors.partnerOccupation}
          >
            <input
              id="partnerOccupation"
              name="partnerOccupation"
              maxLength={50}
              defaultValue={values.partnerOccupation}
              className={inputClass}
            />
          </Field>

          <Field label="飲酒" htmlFor="partnerDrinking" errors={errors.partnerDrinking}>
            <select
              id="partnerDrinking"
              name="partnerDrinking"
              defaultValue={values.partnerDrinking ?? ""}
              className={inputClass}
            >
              <option value="">選択しない</option>
              {habitOrder.map((habit) => (
                <option key={habit} value={habit}>
                  {drinkingLabels[habit]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="喫煙" htmlFor="partnerSmoking" errors={errors.partnerSmoking}>
            <select
              id="partnerSmoking"
              name="partnerSmoking"
              defaultValue={values.partnerSmoking ?? ""}
              className={inputClass}
            >
              <option value="">選択しない</option>
              {habitOrder.map((habit) => (
                <option key={habit} value={habit}>
                  {smokingLabels[habit]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          label="会員番号"
          htmlFor="partnerMemberId"
          hint="アプリのプロフィールに表示されている会員番号・ID"
          errors={errors.partnerMemberId}
        >
          <input
            id="partnerMemberId"
            name="partnerMemberId"
            maxLength={50}
            autoComplete="off"
            defaultValue={values.partnerMemberId}
            className={inputClass}
          />
        </Field>

        <Field
          label="市区町村など"
          htmlFor="area"
          hint="例：新宿区、梅田駅周辺"
          errors={errors.area}
        >
          <input
            id="area"
            name="area"
            maxLength={50}
            defaultValue={values.area}
            className={inputClass}
          />
        </Field>
      </section>

      <Field
        label="内容"
        htmlFor="body"
        required
        hint="どんなやりとりがあったか、どんな手口だったかを具体的に書いてください（10〜5000文字）"
        errors={errors.body}
      >
        <textarea
          id="body"
          name="body"
          required
          minLength={10}
          maxLength={5000}
          rows={10}
          defaultValue={values.body}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-1.5">
        <span className="text-sm font-bold text-zinc-800">
          画像
          <span className="ml-1.5 text-xs font-normal text-zinc-500">任意</span>
        </span>
        <ImagePickerButton />
        <p className="text-xs text-zinc-500">
          プロフィール画面やメッセージのスクリーンショットなど。相手以外の個人情報は隠してください。
        </p>
      </div>

      <Field
        label="ニックネーム"
        htmlFor="nickname"
        hint="空欄の場合は「名無しさん」になります"
        errors={errors.nickname}
      >
        <input
          id="nickname"
          name="nickname"
          maxLength={30}
          defaultValue={values.nickname}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-3">
        <p className="text-right text-xs text-zinc-600">
          投稿すると、
          <Link href="/terms" target="_blank" className="font-bold underline">
            利用規約
          </Link>
          と
          <Link href="/privacy" target="_blank" className="font-bold underline">
            プライバシーポリシー
          </Link>
          に同意したものとみなします。
        </p>
        <div className="flex justify-end">
          <button type="submit" disabled={pending} className={submitClass}>
            {pending ? "投稿中…" : "投稿する"}
          </button>
        </div>
      </div>
    </form>
  );
}
