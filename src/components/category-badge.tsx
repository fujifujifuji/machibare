import type { TroubleCategory } from "@/generated/prisma/enums";
import { categoryDisplayName } from "@/lib/labels";

const colors: Record<TroubleCategory, string> = {
  SCAM: "bg-red-100 text-red-800",
  VENDOR: "bg-amber-100 text-amber-800",
  BADGER_GAME: "bg-purple-100 text-purple-800",
  SOLICITATION: "bg-sky-100 text-sky-800",
  OTHER: "bg-zinc-100 text-zinc-700",
};

export function CategoryBadge({
  category,
  otherCategoryName = null,
}: {
  category: TroubleCategory;
  /** 種類が「その他」のときの内容 */
  otherCategoryName?: string | null;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded px-2 py-0.5 text-xs font-bold ${colors[category]}`}
    >
      {categoryDisplayName(category, otherCategoryName)}
    </span>
  );
}
