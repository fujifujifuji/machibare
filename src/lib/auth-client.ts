import { createAuthClient } from "better-auth/react";

/** ブラウザから /api/auth を呼ぶクライアント（同じオリジンに向く） */
export const authClient = createAuthClient();
