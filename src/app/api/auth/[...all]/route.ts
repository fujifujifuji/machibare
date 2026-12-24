import { getAuth, isGoogleLoginEnabled } from "@/lib/auth";

/** Better Auth の API（ログイン開始・Google からの戻り・ログアウト）をまとめて受ける */
async function handler(request: Request): Promise<Response> {
  if (!isGoogleLoginEnabled()) return new Response(null, { status: 404 });
  return getAuth().handler(request);
}

export { handler as GET, handler as POST };
