import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalList, LegalSection } from "@/components/legal-document";
import { SITE_NAME } from "@/lib/labels";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: `${SITE_NAME}のプライバシーポリシーです。取得する情報、利用目的、第三者への提供、開示・削除の請求について定めています。`,
};

// TODO: 公開前に運営者名・利用する外部サービス（アクセス解析・広告など）を確定し、専門家の確認を受ける
const OPERATOR = "【運営者名】";

export default function PrivacyPage() {
  return (
    <LegalDocument title="プライバシーポリシー" path="/privacy" enactedOn="2026年12月22日">
      <p>
        {OPERATOR}（以下「運営者」）は、「{SITE_NAME}」（以下「本サービス」）における利用者の情報の取扱いについて、次のとおり定めます。
      </p>

      <LegalSection heading="1. 取得する情報">
        <LegalList
          items={[
            "投稿・コメント・通報の際に入力された内容（ニックネーム、本文、相手の情報など）",
            "お問い合わせの際に入力された内容（お名前、メールアドレス、お問い合わせ内容）",
            "アクセスログ（IP アドレス、ブラウザの種類、参照元、アクセス日時など）",
            "Cookie その他これに類する技術によって取得される情報",
          ]}
        />
        <p>
          本サービスに会員登録はありません。お問い合わせを除き、氏名・メールアドレスなどを入力していただくことはありません。投稿本文に個人を特定できる情報を書き込まないでください。
        </p>
      </LegalSection>

      <LegalSection heading="2. 利用目的">
        <LegalList
          items={[
            "本サービスの提供・運営のため",
            "利用規約に違反する行為、スパム、不正アクセスの防止と対応のため",
            "通報・削除依頼・お問い合わせへの対応のため",
            "本サービスの改善と利用状況の分析のため",
            "法令にもとづく請求への対応のため",
          ]}
        />
      </LegalSection>

      <LegalSection heading="3. 公開される情報">
        <p>
          投稿・コメントとして入力された内容（ニックネームを含む）は、本サービス上で誰でも閲覧できる状態で公開されます。IP アドレスなどのアクセスログは公開されません。
        </p>
      </LegalSection>

      <LegalSection heading="4. 第三者への提供">
        <p>運営者は、次の場合を除き、取得した情報を第三者に提供しません。</p>
        <LegalList
          items={[
            "法令にもとづく場合（裁判所の命令、発信者情報開示請求など）",
            "人の生命・身体・財産の保護のために必要で、本人の同意を得ることが難しい場合",
            "本サービスの運営に必要な範囲で、業務委託先に取扱いを委託する場合（運営者が利用するチャットツールへの通知を含みます）",
          ]}
        />
      </LegalSection>

      <LegalSection heading="5. 外部サービスの利用">
        <p>
          本サービスでは、アクセス解析や広告配信のために外部サービスを利用することがあります。これらのサービスは Cookie などを用いて情報を収集することがあり、その取扱いは各サービスのプライバシーポリシーに従います。利用者はブラウザの設定で Cookie を無効にできます。
        </p>
      </LegalSection>

      <LegalSection heading="6. 安全管理">
        <p>
          運営者は、取得した情報の漏えい、滅失、毀損を防ぐため、必要かつ適切な安全管理措置を講じます。
        </p>
      </LegalSection>

      <LegalSection heading="7. 改定">
        <p>
          運営者は、必要に応じて本ポリシーを改定できるものとします。改定後のポリシーは、本サービス上に掲示した時点から効力を生じます。
        </p>
      </LegalSection>

      <LegalSection heading="8. お問い合わせ">
        <p>
          本ポリシーに関するお問い合わせは、
          <Link href="/contact" className="font-bold underline">
            お問い合わせフォーム
          </Link>
          からご連絡ください。
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
