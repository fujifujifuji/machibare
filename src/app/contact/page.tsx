import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { isInquiryType, SITE_NAME } from "@/lib/labels";
import { getParam } from "@/lib/search-params";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: `${SITE_NAME}へのお問い合わせページです。投稿の削除依頼、不具合の報告などはこちらからお送りください。`,
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const type = getParam(await searchParams, "type");

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ name: "お問い合わせ", href: "/contact" }]} />
      <h1 className="text-xl font-bold">お問い合わせ</h1>
      <p className="text-sm leading-relaxed text-zinc-600">
        投稿の削除依頼、不具合の報告、その他のご連絡はこちらからお送りください。
        特定の投稿に問題がある場合は、投稿ページの「この投稿を通報する」からも連絡できます。
        送信された情報は
        <Link href="/privacy" className="font-bold underline">
          プライバシーポリシー
        </Link>
        に従って取り扱います。
      </p>
      <ContactForm defaultType={isInquiryType(type) ? type : undefined} />
    </div>
  );
}
