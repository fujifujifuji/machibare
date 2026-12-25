"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleClick() {
    setIsPending(true);
    const ok = await authClient
      .signOut()
      .then(({ error }) => !error)
      .catch(() => false);
    setIsPending(false);
    setFailed(!ok);
    // ヘッダーをログアウト後の表示にする
    if (ok) router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="rounded-md px-2 py-2 text-zinc-700 hover:bg-zinc-100 disabled:opacity-60 sm:px-3"
    >
      <span role="status">{failed ? "ログアウト失敗（再試行）" : "ログアウト"}</span>
    </button>
  );
}
