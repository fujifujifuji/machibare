import Link from "next/link";
import { siteUrl } from "@/lib/site";

export type BreadcrumbItem = {
  name: string;
  /** 省略するとリンクにしない（現在のページなど） */
  href?: string;
};

/** パンくずリスト（先頭の「ホーム」は自動で付ける）と、検索エンジン向けの構造化データ */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const all: BreadcrumbItem[] = [{ name: "ホーム", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: siteUrl(item.href) } : {}),
    })),
  };

  return (
    <nav aria-label="パンくずリスト" className="text-xs text-zinc-500">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {all.map((item, index) => {
          const isLast = index === all.length - 1;
          return (
            <li key={index} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-zinc-400">
                  ›
                </span>
              )}
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:underline">
                  {item.name}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="break-all text-zinc-700"
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </nav>
  );
}
