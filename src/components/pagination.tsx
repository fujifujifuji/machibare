import Link from "next/link";

type Props = {
  basePath: string;
  /** ページ番号以外に引き継ぐクエリ */
  query: Record<string, string | undefined>;
  page: number;
  totalPages: number;
};

function hrefFor(basePath: string, query: Props["query"], page: number) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

const linkClass =
  "rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50";

export function Pagination({ basePath, query, page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="ページ送り" className="flex items-center justify-center gap-3">
      {page > 1 ? (
        <Link href={hrefFor(basePath, query, page - 1)} className={linkClass}>
          ← 前へ
        </Link>
      ) : (
        <span className={`${linkClass} invisible`}>← 前へ</span>
      )}
      <span className="text-sm text-zinc-600">
        {page} / {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={hrefFor(basePath, query, page + 1)} className={linkClass}>
          次へ →
        </Link>
      ) : (
        <span className={`${linkClass} invisible`}>次へ →</span>
      )}
    </nav>
  );
}
