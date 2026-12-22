"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Field, FormMessage, inputClass, submitClass } from "@/components/form-controls";
import { reportReasonLabels, reportReasonOrder } from "@/lib/labels";
import type { FormState } from "@/lib/validation";
import { createReportAction, type ReportField } from "../../actions";

const initialState: FormState<ReportField> = { status: "idle" };

export function ReportForm({ postId }: { postId: number }) {
  const [state, formAction, pending] = useActionState(
    createReportAction,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="space-y-3">
        <FormMessage status={state.status} message={state.message} />
        <Link
          href={`/posts/${postId}`}
          className="inline-block text-sm font-bold text-red-600 hover:underline"
        >
          ← 投稿に戻る
        </Link>
      </div>
    );
  }

  const values = state.values ?? {};
  const errors = state.errors ?? {};

  return (
    <form
      action={formAction}
      className="grid gap-5 rounded-lg border border-zinc-200 bg-white p-5"
    >
      <input type="hidden" name="postId" value={postId} />
      <FormMessage status={state.status} message={state.message} />

      <fieldset className="grid gap-2">
        <legend className="mb-1.5 text-sm font-bold text-zinc-800">
          通報の理由
          <span className="ml-1.5 rounded bg-red-600 px-1.5 py-0.5 text-[10px] text-white">
            必須
          </span>
        </legend>
        {reportReasonOrder.map((reason) => (
          <label key={reason} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="reason"
              value={reason}
              required
              defaultChecked={values.reason === reason}
              className="accent-red-600"
            />
            {reportReasonLabels[reason]}
          </label>
        ))}
        {errors.reason?.map((error) => (
          <p key={error} className="text-xs font-medium text-red-600">
            {error}
          </p>
        ))}
      </fieldset>

      <Field label="詳細" htmlFor="detail" errors={errors.detail}>
        <textarea
          id="detail"
          name="detail"
          rows={5}
          maxLength={1000}
          defaultValue={values.detail}
          className={inputClass}
        />
      </Field>

      <div>
        <button type="submit" disabled={pending} className={submitClass}>
          {pending ? "送信中…" : "通報する"}
        </button>
      </div>
    </form>
  );
}
