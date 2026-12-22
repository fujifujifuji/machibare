import type {
  Gender,
  InquiryType,
  ReportReason,
  TroubleCategory,
} from "@/generated/prisma/enums";

export const SITE_NAME = "マチバレ";

/** アプリ一覧のうち「その他」の slug（選ぶとアプリ名を入力する） */
export const OTHER_APP_SLUG = "other";

export const categoryLabels: Record<TroubleCategory, string> = {
  SCAM: "詐欺",
  VENDOR: "業者",
  BADGER_GAME: "美人局",
  SOLICITATION: "勧誘",
  OTHER: "その他",
};

export const categoryDescriptions: Record<TroubleCategory, string> = {
  SCAM: "ロマンス詐欺・投資詐欺・金銭の要求など",
  VENDOR: "援デリ・サクラ・外部サイトへの誘導など",
  BADGER_GAME: "会った後に第三者から脅される・金銭を要求される",
  SOLICITATION: "投資・ネットワークビジネス・宗教などへの勧誘",
  OTHER: "上記にあてはまらないトラブル",
};

export const genderLabels: Record<Gender, string> = {
  FEMALE: "女性",
  MALE: "男性",
};

/** 「実際に会った／会っていない」の表示 */
export function metLabel(met: boolean): string {
  return met ? "実際に会った" : "会っていない";
}

export const reportReasonLabels: Record<ReportReason, string> = {
  PERSONAL_INFO: "個人情報が書かれている",
  DEFAMATION: "誹謗中傷・事実と異なる内容",
  SPAM: "スパム・宣伝",
  OTHER: "その他",
};

export const categoryOrder = Object.keys(categoryLabels) as TroubleCategory[];
export const inquiryTypeLabels: Record<InquiryType, string> = {
  DELETION_REQUEST: "投稿の削除依頼",
  BUG: "不具合の報告",
  OTHER: "その他",
};

export const inquiryTypeOrder = Object.keys(inquiryTypeLabels) as InquiryType[];
export const genderOrder = Object.keys(genderLabels) as Gender[];
export const reportReasonOrder = Object.keys(reportReasonLabels) as ReportReason[];

export function isTroubleCategory(value: unknown): value is TroubleCategory {
  return typeof value === "string" && value in categoryLabels;
}

/** 表示用のアプリ名（「その他」で入力されたアプリ名があればそれを添える） */
export function appDisplayName(
  app: { slug: string; name: string },
  otherAppName: string | null,
): string {
  return app.slug === OTHER_APP_SLUG && otherAppName
    ? `${app.name}（${otherAppName}）`
    : app.name;
}

/** 投稿の見出し（タイトル欄がないため、アプリ・種類・相手の名前から組み立てる） */
export function postHeading(post: {
  app: { slug: string; name: string };
  otherAppName: string | null;
  category: TroubleCategory;
  partnerName: string | null;
}): string {
  const partner = post.partnerName ? `「${post.partnerName}」` : "";
  return `${appDisplayName(post.app, post.otherAppName)}の${categoryLabels[post.category]}${partner}`;
}

export function isInquiryType(value: unknown): value is InquiryType {
  return typeof value === "string" && value in inquiryTypeLabels;
}
