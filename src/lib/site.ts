/** サイトの絶対 URL（通知のリンクや構造化データ用。SITE_URL が未設定ならローカル） */
export function siteUrl(path: string): string {
  const base = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  return `${base}${path}`;
}
