import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";

const apps = [
  { slug: "tinder", name: "Tinder" },
  { slug: "pairs", name: "Pairs" },
  { slug: "with", name: "with" },
  { slug: "tapple", name: "タップル" },
  { slug: "sugardaddy", name: "シュガーダディ" },
  { slug: "paters", name: "ペイターズ" },
  { slug: "happymail", name: "ハッピーメール" },
  { slug: "wakuwakumail", name: "ワクワクメール" },
  { slug: "jmail", name: "Jメール" },
  { slug: "loveand", name: "ラブアン" },
  { slug: "other", name: "その他" },
];

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL が設定されていません");

  const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });
  try {
    for (const [index, app] of apps.entries()) {
      await prisma.app.upsert({
        where: { slug: app.slug },
        update: { name: app.name, sortOrder: index },
        create: { ...app, sortOrder: index },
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
