"use client";

import { useRef, useState } from "react";

/**
 * 画像を選ぶボタン。
 * アップロード処理はまだ実装していないため、input に name を付けず
 * 選んだ画像はサーバーへ送信しない。
 */
export function ImagePickerButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileNames, setFileNames] = useState<string[]>([]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) =>
          setFileNames(Array.from(event.target.files ?? [], (file) => file.name))
        }
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-700 hover:bg-zinc-50"
      >
        画像を選択
      </button>
      <span className="text-xs text-zinc-500">
        {fileNames.length > 0 ? fileNames.join("、") : "選択されていません"}
      </span>
    </div>
  );
}
