import "server-only";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

function createPrismaClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL が設定されていません");
  }
  return new PrismaClient({ adapter: new PrismaMariaDb(url) });
}

// 開発中のホットリロードで接続プールが増え続けないよう、グローバルに 1 つだけ保持する。
// `prisma generate` でクライアントが作り直されたら（クラスが変わったら）作り直す。
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  prismaClientClass?: typeof PrismaClient;
};

function getPrismaClient(): PrismaClient {
  if (process.env.NODE_ENV === "production") {
    return createPrismaClient();
  }
  if (!globalForPrisma.prisma || globalForPrisma.prismaClientClass !== PrismaClient) {
    void globalForPrisma.prisma?.$disconnect();
    globalForPrisma.prisma = createPrismaClient();
    globalForPrisma.prismaClientClass = PrismaClient;
  }
  return globalForPrisma.prisma;
}

export const prisma = getPrismaClient();
