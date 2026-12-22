import "server-only";

/**
 * Slack の mrkdwn で意味を持つ文字をエスケープする。
 * 利用者の入力に <!channel> やリンクを仕込まれても通知が荒れないようにする。
 */
export function escapeSlack(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** 長い文章を Slack 用に切り詰める */
export function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max)}…` : text;
}

/** サイトの URL（通知に載せるリンク用） */
export function siteUrl(path: string): string {
  const base = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  return `${base}${path}`;
}

/**
 * Slack の Incoming Webhook に通知する。
 * SLACK_WEBHOOK_URL が未設定なら何もしない。失敗しても例外は投げずログだけ残す。
 */
export async function notifySlack(text: string): Promise<void> {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) return;

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      console.error("Slack notification failed", response.status, await response.text());
    }
  } catch (error) {
    console.error("Slack notification failed", error);
  }
}
