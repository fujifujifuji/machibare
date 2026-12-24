import { type FormEvent, startTransition } from "react";

/**
 * フォームを送信しても入力をリセットしない onSubmit を作る。
 *
 * React 19 は <form action={...}> の送信が終わるたびに（エラーのときも）フォームをリセットする。
 * すると、エラーで戻った画面で select やラジオの選択が消えたり、
 * 表示と送信される値がずれたりする。JavaScript が動くときは通常の送信を止めて、ここでアクションを呼ぶ。
 * action 属性は JavaScript なしで送信したとき用に残しておく。
 */
export function submitWithoutReset(action: (formData: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  };
}
