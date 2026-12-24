import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";

/** 規約・ポリシー用の文書レイアウト */
export function LegalDocument({
  title,
  path,
  enactedOn,
  children,
}: {
  title: string;
  /** パンくずリスト用のパス */
  path: string;
  enactedOn: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ name: title, href: path }]} />
      <article className="space-y-6 rounded-lg border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-800 sm:p-8">
      <header className="space-y-1">
        <h1 className="text-xl font-bold">{title}</h1>
        <p className="text-xs text-zinc-500">制定日：{enactedOn}</p>
      </header>
      {children}
      </article>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h2 className="text-base font-bold">{heading}</h2>
      {children}
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ol className="list-decimal space-y-1 pl-6">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );
}
