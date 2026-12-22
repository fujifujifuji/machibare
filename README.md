# マチバレ

マッチングアプリ・出会い系で遭遇した詐欺・業者・美人局などのトラブル情報を共有する掲示板。

- Next.js 16 (App Router) / React 19 / Tailwind CSS 4
- MySQL + Prisma 7（`@prisma/adapter-mariadb` で接続）
- Node.js 24（`.node-version`）

## ディレクトリ構成

| パス | 内容 |
| --- | --- |
| `prisma/schema.prisma` | テーブル定義 |
| `prisma/seed.ts` | 初期データ（アプリ一覧） |
| `src/repositories/` | DB とのやりとり。DB へのアクセスはここからだけ行う |
| `src/app/posts/actions.ts` | Server Actions（投稿・コメント・通報） |
| `src/app/contact/actions.ts` | Server Action（お問い合わせ） |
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
| `SITE_URL` | Slack 通知に載せるリンクのベース URL |

日本語を保存するため、DB は utf8mb4 で作成しておく（MySQL 5.7 はサーバーの既定が latin1 のため）。

```sql
CREATE DATABASE machibare CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

```bash
npm run db:migrate          # マイグレーション
npm run db:seed             # アプリ一覧を登録
npm run dev
```

## 画面

| URL | 内容 |
| --- | --- |
| `/` | トップ（検索・アプリ一覧・種類一覧・新着） |
| `/posts` | 投稿一覧（アプリ・種類・キーワードで絞り込み） |
| `/apps` | アプリ一覧（アプリごとの投稿数） |
| `/apps/[slug]` | アプリ別の投稿一覧 |
| `/posts/new` | 投稿フォーム（画像は選択ボタンのみ。アップロード処理は未実装） |
| `/posts/[id]` | 投稿詳細・コメント |
| `/posts/[id]/report` | 通報フォーム |
| `/contact` | お問い合わせ（`?type=DELETION_REQUEST` で削除依頼を選択済みにする） |
| `/terms` | 利用規約 |
| `/privacy` | プライバシーポリシー |

利用規約・プライバシーポリシーの運営者名などは `【運営者名】` のままなので、公開前に確定させること。
