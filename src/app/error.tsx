"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-4 py-12 text-center">
      <h1 className="text-xl font-bold">エラーが発生しました</h1>
      <p className="text-sm text-zinc-600">時間をおいて再度お試しください。</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-bold hover:bg-zinc-50"
      >
        再読み込み
      </button>
    </div>
  );
}
