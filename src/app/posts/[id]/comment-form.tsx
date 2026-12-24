"use client";

import { useActionState } from "react";
import { Field, FormMessage, inputClass, submitClass } from "@/components/form-controls";
import type { FormState } from "@/lib/validation";
import { createCommentAction, type CommentField } from "../actions";

const initialState: FormState<CommentField> = { status: "idle" };

export function CommentForm({ postId }: { postId: number }) {
  const [state, formAction, pending] = useActionState(
    createCommentAction,
    initialState,
  );
  const values = state.values ?? {};
  const errors = state.errors ?? {};

  return (
    <form
      action={formAction}
      className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4"
    >
      <h3 className="text-sm font-bold">コメントを書く</h3>
      <input type="hidden" name="postId" value={postId} />
      <FormMessage status={state.status} message={state.message} />
      <Field label="コメント" htmlFor="comment-body" required errors={errors.body}>
        <textarea
          id="comment-body"
          name="body"
          required
          maxLength={2000}
          rows={4}
          defaultValue={values.body}
          placeholder="同じ相手に遭遇した、似た手口を見た、など"
          className={inputClass}
        />
      </Field>
      <Field
        label="ニックネーム"
        htmlFor="comment-nickname"
        hint="空欄の場合は「名無しさん」になります"
        errors={errors.nickname}
      >
        <input
          id="comment-nickname"
          name="nickname"
          maxLength={30}
          defaultValue={values.nickname}
          className={inputClass}
        />
      </Field>
      <div>
        <button type="submit" disabled={pending} className={submitClass}>
          {pending ? "送信中…" : "コメントする"}
        </button>
      </div>
    </form>
  );
}
