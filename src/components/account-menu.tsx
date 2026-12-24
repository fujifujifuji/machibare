import Link from "next/link";
import { isGoogleLoginEnabled } from "@/lib/auth";
import { getViewer } from "@/lib/viewer";
import { LogoutButton } from "./logout-button";

/** ヘッダーのログイン・ログアウト */
export async function AccountMenu() {
  const viewer = await getViewer();
  if (viewer) return <LogoutButton />;
  if (!isGoogleLoginEnabled()) return null;
  return (
    <Link
      href="/login"
      className="rounded-md px-2 py-2 text-zinc-700 hover:bg-zinc-100 sm:px-3"
    >
      ログイン
    </Link>
  );
}
