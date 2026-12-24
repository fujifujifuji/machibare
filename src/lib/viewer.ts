import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { getAuth, isGoogleLoginEnabled } from "@/lib/auth";

export type Viewer = {
  /** User.id */
  id: string;
};

/**
 * ログイン中のユーザー。未ログインなら null。
 * Server Action は画面を通らず直接呼べるので、ログイン必須の処理では毎回これで確かめること
 */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  const requestHeaders = await headers();
  if (!isGoogleLoginEnabled()) return null;
  const session = await getAuth().api.getSession({ headers: requestHeaders });
  return session ? { id: session.user.id } : null;
});
