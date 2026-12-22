"use client";

import { useActionState } from "react";
import { Field, FormMessage, inputClass, submitClass } from "@/components/form-controls";
import { inquiryTypeLabels, inquiryTypeOrder } from "@/lib/labels";
import type { FormState } from "@/lib/validation";
import { createInquiryAction, type InquiryField } from "./actions";

const initialState: FormState<InquiryField> = { status: "idle" };

export function ContactForm({ defaultType }: { defaultType?: string }) {
  const [state, formAction, pending] = useActionState(
    createInquiryAction,
    initialState,
  );

  if (state.status === "success") {
    return <FormMessage status={state.status} message={state.message} />;
  }

  const values = state.values ?? {};
  const errors = state.errors ?? {};

  return (
    <form
      action={formAction}
      className="grid gap-5 rounded-lg border border-zinc-200 bg-white p-5"
    >
      <FormMessage status={state.status} message={state.message} />

      <Field label="お問い合わせの種類" htmlFor="type" required errors={errors.type}>
        <select
          id="type"
          name="type"
          required
          defaultValue={values.type ?? defaultType ?? ""}
          className={inputClass}
        >
          <option value="" disabled>
            選択してください
          </option>
          {inquiryTypeOrder.map((type) => (
            <option key={type} value={type}>
              {inquiryTypeLabels[type]}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="お名前" htmlFor="name" errors={errors.name}>
          <input
            id="name"
            name="name"
            maxLength={50}
            defaultValue={values.name}
            className={inputClass}
          />
        </Field>
        <Field
          label="メールアドレス"
          htmlFor="email"
          hint="返信が必要な場合は入力してください"
          errors={errors.email}
        >
          <input
            id="email"
            name="email"
            type="email"
            maxLength={254}
            defaultValue={values.email}
            className={inputClass}
          />
        </Field>
      </div>

      <Field
        label="お問い合わせ内容"
        htmlFor="body"
        required
        hint="削除依頼の場合は、対象の投稿の URL と理由を書いてください"
        errors={errors.body}
      >
        <textarea
          id="body"
          name="body"
          required
          maxLength={5000}
          rows={8}
          defaultValue={values.body}
          className={inputClass}
        />
      </Field>

      <div className="flex justify-end">
        <button type="submit" disabled={pending} className={submitClass}>
          {pending ? "送信中…" : "送信する"}
        </button>
      </div>
    </form>
  );
}
