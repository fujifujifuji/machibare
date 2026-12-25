import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError } from "better-auth/api";
import { siteUrl } from "@/lib/site";
import { prisma } from "@/repositories/client";

/** Google ログインを使えるか。鍵が揃っていなければボタンを出さない */
export function isGoogleLoginEnabled(): boolean {
  return Boolean(
    process.env.BETTER_AUTH_SECRET &&
      process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET,
  );
}

/** 外部アカウントのメールアドレスが未確認のときに /login?error= で返すコード */
export const EMAIL_UNVERIFIED_ERROR = "EMAIL_UNVERIFIED";

const SESSION_DAYS = 30;

function createAuth() {
  return betterAuth({
    // 省略すると Host ヘッダーから推定され、偽の Host で戻り先を変えられるため必ず指定する
    baseURL: siteUrl(""),
    secret: process.env.BETTER_AUTH_SECRET,
    // 初回登録の途中で失敗したとき、ユーザーだけが残って以後ログインできなくなるのを防ぐ
    database: prismaAdapter(prisma, { provider: "mysql", transaction: true }),
    // X・LINE を追加するときは、ここに twitter / line を足してログイン画面にボタンを置く
    socialProviders: isGoogleLoginEnabled()
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
            // 複数のアカウントを使い分けている人が毎回選べるようにする
            prompt: "select_account",
            // ID トークンを直接送るログインは使わないので閉じておく
            disableIdTokenSignIn: true,
          },
        }
      : {},
    account: {
      encryptOAuthTokens: true,
      // メールアドレスは別の人に再割り当てされることがあるので、一致しても既存ユーザーに自動で紐付けない
      accountLinking: { disableImplicitLinking: true },
    },
    session: {
      expiresIn: SESSION_DAYS * 24 * 60 * 60,
      // Server Component では cookie を更新できず、DB の期限だけが延びてしまう。
      // 延長はせず、期限が切れたらログインし直してもらう
      disableSessionRefresh: true,
    },
    // Google から戻ったあとの失敗（手続きの期限切れなど）もログイン画面で案内する
    onAPIError: { errorURL: "/login" },
    advanced: {
      // X-Forwarded-For は利用者が偽装できるので、nginx が上書きする X-Real-IP だけを使う
      ipAddress: { ipAddressHeaders: ["x-real-ip"] },
    },
    databaseHooks: {
      user: {
        create: {
          // 未確認のメールアドレスで、他人のアドレスを先に登録されないようにする。
          // LINE は確認済みかどうかを返さない（常に未確認になる）ので、追加するときに見直すこと
          before: async (user) => {
            if (user.emailVerified !== true) {
              throw new APIError("BAD_REQUEST", {
                code: EMAIL_UNVERIFIED_ERROR,
                message: "メールアドレスの確認が済んでいません。",
              });
            }
          },
        },
      },
    },
  });
}

let instance: ReturnType<typeof createAuth> | undefined;

/** Better Auth 本体。鍵が無い環境でもサイトが動くよう、使うときに初めて作る */
export function getAuth() {
  return (instance ??= createAuth());
}
