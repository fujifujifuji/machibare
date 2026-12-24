import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";
import type { AppGroup } from "../src/generated/prisma/enums";

// 並び順はこの配列の順（アプリ一覧では区分ごとのセクション内でこの順に並ぶ）
// 紹介（運営会社・公式サイト・紹介文）は 2026年12月に公式サイト・特商法表記・利用規約で確認した内容。
// 運営会社や料金は変わることがあるので、定期的に見直すこと。
type AppSeed = {
  slug: string;
  name: string;
  group: AppGroup;
  /** 運営会社（アプリ詳細ページの紹介に出す） */
  company?: string;
  /** 公式サイト */
  officialUrl?: string;
  /** 紹介文 */
  description?: string;
};

const apps: AppSeed[] = [
  {
    slug: "tinder",
    name: "Tinder",
    group: "MATCHING",
    company: "MGジャパンサービス合同会社",
    officialUrl: "https://tinder.com/ja",
    description:
      "米国発のマッチングアプリで、2012年に誕生し185以上の国と地域で提供されている。日本に住む利用者の契約相手はMGジャパンサービス合同会社。18歳以上が対象で、プロフィールをスワイプして相手を選ぶ方式。アプリは無料で入手でき、一部機能は有料プランで提供される。",
  },
  {
    slug: "pairs",
    name: "Pairs",
    group: "MATCHING",
    company: "株式会社エウレカ",
    officialUrl: "https://www.pairs.lv/",
    description:
      "株式会社エウレカが運営する恋活・婚活向けのマッチングアプリで、2012年にサービスを始めた。運営会社は米Match Groupのグループ企業。18歳以上で未婚かつ交際相手がいない人が対象で、公的証明書による本人確認が必須。登録は無料で、男性は2通目以降のメッセージに有料会員登録が必要になる。",
  },
  {
    slug: "with",
    name: "with",
    group: "MATCHING",
    company: "株式会社with",
    officialUrl: "https://with.is/",
    description:
      "株式会社withが運営する恋活・婚活向けのマッチングアプリで、2016年にサービスを始めた。運営会社は持株会社エニトグループのグループ会社。高校生を除く18歳以上の独身者（離婚歴のある人を含む）が対象で、公的証明書による本人確認が必須。登録は無料で、有料プランがある。",
  },
  {
    slug: "tapple",
    name: "タップル",
    group: "MATCHING",
    company: "株式会社タップル",
    officialUrl: "https://tapple.me/",
    description:
      "サイバーエージェントの完全子会社である株式会社タップルが運営するマッチングアプリ。高校生を除く18歳以上の独身者が対象。メッセージのやり取りには、運転免許証などの公的書類による本人確認が必要。女性は無料で、男性はマッチングまで無料、その後のメッセージ送信には有料プランが必要。",
  },
  {
    slug: "sugardaddy",
    name: "シュガーダディ",
    group: "PAPAKATSU",
    company: "株式会社SYNAPS",
    officialUrl: "https://sugardaddy.jp/",
    description:
      "株式会社SYNAPS（札幌市）が運営するマッチングサービスで、経営者など高収入の男性と女性の出会いをうたっている。女性は無料、男性は月額制の有料プラン。公式サイトは顔認証による本人確認と、男性会員の年収確認を掲げている。",
  },
  {
    slug: "paters",
    name: "ペイターズ",
    group: "PAPAKATSU",
    company: "AnySocial Japan株式会社",
    officialUrl: "https://paters.jp/",
    description:
      "AnySocial Japan株式会社が運営するマッチングサービスで、ハイクラス層向けの出会いを掲げている。18歳未満は利用できず、メッセージの送信には年齢確認が必要。会員の投稿は事前に審査するとしている。課金はポイント購入方式。",
  },
  {
    slug: "happymail",
    name: "ハッピーメール",
    group: "MATCHING",
    company: "株式会社アイベック",
    officialUrl: "https://www.happymail.co.jp/",
    description:
      "株式会社アイベック（福岡市）が運営する出会い系サイト・アプリで、公式には創設から25年以上の運営実績を掲げている。高校生を除く18歳以上が対象で、年齢確認が必要。恋人探しから趣味の友人探しまで、目的を限らない出会いを扱う。女性は基本無料、男性はポイントを前払いで購入して使う。",
  },
  {
    slug: "wakuwakumail",
    name: "ワクワクメール",
    group: "MATCHING",
    company: "有限会社コロン（運営受託：株式会社ワクワクコミュニケーションズ）",
    officialUrl: "https://550909.com/",
    description:
      "2001年から続く出会い系サイト・アプリ。会社概要では事業者が有限会社コロン、運営の受託会社が株式会社ワクワクコミュニケーションズとなっている。高校生を除く18歳以上が対象で、年齢確認が必要。登録料や月会費はなく、必要な機能ごとにポイントを前払いで買う方式で、女性は男性とのやり取りが無料。",
  },
  {
    slug: "jmail",
    name: "Jメール",
    group: "MATCHING",
    company: "有限会社エムアイシー総合企画",
    officialUrl: "https://mintj.com/",
    description:
      "有限会社エムアイシー総合企画が運営する出会い系サイト・アプリで、Web版は「ミントC!Jメール」の名前で提供されている。18歳以上が対象で、やり取りの前に公的証明書による年齢確認が必要。月額料金はなく、女性は無料、男性は使った機能に応じてポイントを消費する方式。",
  },
  {
    slug: "loveand",
    name: "ラブアン",
    group: "PAPAKATSU",
    company: "株式会社Blueborn",
    officialUrl: "https://lovean.jp/",
    description:
      "株式会社Bluebornが運営するマッチングアプリ「ラブアン（Love&）」。高校生を除く18歳以上が利用対象で、ほかの会員とメッセージを交換するには年齢確認が必要。",
  },
  {
    slug: "tokyocalendar",
    name: "東京カレンダー",
    group: "MATCHING",
    company: "東京カレンダー株式会社",
    officialUrl: "https://tokyo-calendar-date.jp/",
    description:
      "東京カレンダー株式会社が運営するマッチングアプリ「東カレデート」。高校生を除く18歳以上の独身者が対象で、入会時に審査を行う審査制をとる。年収証明・独身証明などの任意の認証がある。有料サービスとして、月額制の「ゴールドメンバー」やコインの購入がある。",
  },
  {
    slug: "paddy",
    name: "Paddy",
    group: "MATCHING",
    company: "株式会社オスリー",
    officialUrl: "https://www.paddy67.today/",
    description:
      "株式会社オスリーが運営するマッチングアプリ「paddy（パディ）」で、以前はPaddy67の名前で提供されていた。18歳以上が対象で、利用には公的身分証による年齢確認が必要。会う日程を決める「お約束機能」などがある。女性は無料で、有料会員プランがある。公式は、金銭のやり取りを前提とした出会いを推奨しないと明記している。",
  },
  {
    slug: "cuddle",
    name: "Cuddle",
    group: "MARRIED",
    company: "Third Hub株式会社",
    officialUrl: "https://www.cuddle-jp.com/",
    description:
      "Third Hub株式会社（福岡市）が運営する既婚者専用のマッチングアプリ「カドル（Cuddle）」。18歳以上の既婚者が対象で、メッセージを使うには公的証明書による本人確認と年齢確認が必要。登録からマッチングまでは男女とも無料で、男性が女性にメッセージを送るには有料プランへの加入が必要。",
  },
  {
    slug: "healmate",
    name: "Healmate",
    group: "MARRIED",
    company: "レゾンデートル株式会社",
    officialUrl: "https://healmate.jp/",
    description:
      "レゾンデートル株式会社が運営する既婚者専用のマッチングサービス。法律上の婚姻関係にある18歳以上が対象で、公的身分証による本人確認と電話番号の認証が必要。女性は無料で使えるプランがあり、男性は月額制の有料プラン。金銭のやり取りや商業目的の利用は規約で禁止されている。",
  },
  {
    slug: "kikonshaclub",
    name: "既婚者クラブ",
    group: "MARRIED",
    company: "株式会社リンクス",
    officialUrl: "https://kikonclub.com/",
    description:
      "株式会社リンクス（東京都港区）が運営する既婚者向けのマッチングサービス。登録できるのは既婚者のみで、メッセージのやり取りには公的書類による年齢確認が必要。基本機能は男女とも無料、女性は全機能が無料で、男性は月額制の有料プランが必要。オフラインイベントも行っている。",
  },
  {
    slug: "x",
    name: "X",
    group: "SNS",
    company: "X Corp.",
    officialUrl: "https://x.com/",
    description:
      "X Corp.が提供するSNSで、旧称はTwitter。短いテキストや画像・動画を投稿・共有でき、利用は13歳以上が対象。ほかの利用者とダイレクトメッセージでやり取りすることもできる。",
  },
  {
    slug: "instagram",
    name: "Instagram",
    group: "SNS",
    company: "Meta Platforms, Inc.",
    officialUrl: "https://www.instagram.com/",
    description:
      "米Meta Platforms, Inc.が提供する、写真や動画を共有するSNS。利用は13歳以上、またはその国でInstagramを使える法定年齢以上が対象。写真・動画の投稿のほか、ダイレクトメッセージで利用者同士がやり取りできる。",
  },
  { slug: "other", name: "その他", group: "MATCHING" },
];

/** 紹介の項目（未指定は null にして、seed から消した内容が DB に残らないようにする） */
function profileOf(app: AppSeed) {
  return {
    company: app.company ?? null,
    officialUrl: app.officialUrl ?? null,
    description: app.description ?? null,
  };
}

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL が設定されていません");

  const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });
  try {
    for (const [index, app] of apps.entries()) {
      await prisma.app.upsert({
        where: { slug: app.slug },
        update: { ...profileOf(app), name: app.name, group: app.group, sortOrder: index },
        create: { ...app, ...profileOf(app), sortOrder: index },
      });
    }
    console.log(`apps: ${apps.length} 件を登録しました`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
