import Form from "next/form";
import type { AppSummary } from "@/repositories/app-repository";
import { categoryLabels, categoryOrder } from "@/lib/labels";
import { inputClass } from "./form-controls";

type Props = {
  action: string;
  /** 渡したときだけアプリの絞り込みを表示する */
  apps?: AppSummary[];
  defaults: { app?: string; category?: string; q?: string };
};

export function PostSearchForm({ action, apps, defaults }: Props) {
  return (
    <Form
      action={action}
      className="grid gap-2 rounded-lg border border-zinc-200 bg-white p-3 sm:grid-cols-[auto_auto_1fr_auto]"
    >
      {apps && (
        <select
          name="app"
          defaultValue={defaults.app ?? ""}
          aria-label="アプリ"
          className={inputClass}
        >
          <option value="">すべてのアプリ</option>
          {apps.map((app) => (
            <option key={app.id} value={app.slug}>
              {app.name}
            </option>
          ))}
        </select>
      )}
      <select
        name="category"
        defaultValue={defaults.category ?? ""}
        aria-label="トラブルの種類"
        className={inputClass}
      >
        <option value="">すべての種類</option>
        {categoryOrder.map((category) => (
          <option key={category} value={category}>
            {categoryLabels[category]}
          </option>
        ))}
      </select>
      <input
        type="search"
        name="q"
        defaultValue={defaults.q ?? ""}
        placeholder="キーワード・相手の名前で検索"
        aria-label="キーワード"
        className={inputClass}
      />
      <button
        type="submit"
        className="rounded-md bg-zinc-900 px-5 py-2 text-sm font-bold text-white hover:bg-zinc-700"
      >
        検索
      </button>
    </Form>
  );
}
