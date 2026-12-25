# マチバレ

マッチングアプリ・出会い系で遭遇した詐欺・業者・美人局などのトラブル情報を共有する掲示板。

- Next.js 16 (App Router) / React 19 / Tailwind CSS 4
- MySQL + Prisma 7（`@prisma/adapter-mariadb` で接続）
- Node.js 26（`.node-version`）

## ディレクトリ構成

| パス | 内容 |
| --- | --- |
| `prisma/schema.prisma` | テーブル定義 |
| `prisma/seed.ts` | 初期データ（アプリ一覧） |
| `src/repositories/` | DB とのやりとり。DB へのアクセスはここからだけ行う（ログイン関連の表は Better Auth が読み書きする） |
| `src/app/posts/actions.ts` | Server Actions（投稿・コメント・通報） |
| `src/app/contact/actions.ts` | Server Action（お問い合わせ） |
| `src/lib/auth.ts` | ログイン（Better Auth）の設定。ログイン中のユーザーは `src/lib/viewer.ts` の `getViewer()` で取る |
| `src/lib/slack.ts` | Slack 通知（新規投稿・お問い合わせ） |
| `src/lib/` | 表示ラベル・バリデーションなどの共通処理 |
| `src/components/` | 共通 UI |
| `src/generated/prisma/` | Prisma Client（自動生成・git 管理外） |

## セットアップ

```bash
npm install                 # postinstall で Prisma Client も生成される
cp .env.example .env        # DATABASE_URL を自分の MySQL に合わせて書き換える
```

| 環境変数 | 内容 |
| --- | --- |
| `DATABASE_URL` | MySQL の接続先 |
| `SLACK_WEBHOOK_URL` | 新規投稿・お問い合わせを通知する Slack の Incoming Webhook URL。未設定なら通知しない |
| `SITE_URL` | サイトの公開 URL。Slack 通知のリンクと Google ログインの戻り先に使う |
| `BETTER_AUTH_SECRET` | ログインの暗号化などに使う秘密の値（`openssl rand -base64 32` で作る） |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google ログインの OAuth クライアント。`BETTER_AUTH_SECRET` と合わせて 3 つ揃うまでログインボタンは出ない |

日本語を保存するため、DB は utf8mb4 で作成しておく（MySQL 5.7 はサーバーの既定が latin1 のため）。

```sql
CREATE DATABASE machibare CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

```bash
npm run db:migrate          # マイグレーション
npm run db:seed             # アプリ一覧を登録
npm run dev
```

## Google ログインの設定

[Google Cloud Console](https://console.cloud.google.com/) で行う。

1. 「OAuth 同意画面」を設定する（ユーザーの種類は「外部」。スコープの追加は不要）。このアプリが使うのは名前・メールアドレス・プロフィールだけなので、公開ステータスが「テスト」でも誰でもログインできる（利用者の制限には使えない）
2. 「認証情報」→「OAuth クライアント ID」を「ウェブ アプリケーション」で作る。ローカル用と本番用は分ける

   | | 承認済みのリダイレクト URI |
   | --- | --- |
   | ローカル | `http://localhost:3000/api/auth/callback/google` |
   | 本番 | `https://<ドメイン>/api/auth/callback/google` |

3. `.env` に `BETTER_AUTH_SECRET`・`GOOGLE_CLIENT_ID`・`GOOGLE_CLIENT_SECRET` を設定し、`SITE_URL` が上の URI のドメインと一致していることを確認する
4. `npm run db:deploy`（ローカルは `npm run db:migrate`）でテーブルを作り、アプリを再起動する

本番の nginx では `proxy_set_header X-Real-IP $remote_addr;` を設定しておく（ログイン API の回数制限を IP ごとに数えるため）。

## 画面

| URL | 内容 |
| --- | --- |
| `/` | トップ（アプリ一覧・種類一覧・新着） |
| `/posts` | 投稿一覧（新着順） |
| `/apps` | アプリ一覧（パパ活・マッチングアプリ・既婚者マッチングアプリ・SNS に分けて表示。アプリごとの投稿数付き） |
| `/apps/[slug]` | アプリ別の投稿一覧 |
| `/category/[slug]` | トラブルの種類別の投稿一覧（`scam` 詐欺 / `vendor` 業者 / `badger-game` 美人局 / `solicitation` 勧誘 / `other` その他） |
| `/posts/new` | 投稿フォーム（画像は選択ボタンのみ。アップロード処理は未実装） |
| `/posts/[id]` | 投稿詳細・コメント |
| `/posts/[id]/report` | 通報フォーム |
| `/login` | ログイン（Google） |
| `/contact` | お問い合わせ（`?type=DELETION_REQUEST` で削除依頼を選択済みにする） |
| `/terms` | 利用規約 |
| `/privacy` | プライバシーポリシー |

利用規約・プライバシーポリシーの運営者名などは `【運営者名】` のままなので、公開前に確定させること。

アプリ詳細ページの紹介（運営会社・公式サイト・紹介文）は `prisma/seed.ts` で管理している。2026年12月時点で公式サイトなどを確認した内容なので、変更があれば seed を直して `npm run db:seed` を流す。
