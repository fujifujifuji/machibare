export type SearchParams = Record<string, string | string[] | undefined>;

/** クエリ文字列から 1 つ目の値を取り出す（空文字は undefined） */
export function getParam(params: SearchParams, key: string): string | undefined {
  const value = params[key];
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim();
  return trimmed ? trimmed : undefined;
}

/** ページ番号（不正な値は 1） */
export function getPage(params: SearchParams): number {
  const page = Number(getParam(params, "page"));
  return Number.isInteger(page) && page > 0 ? page : 1;
}

/** パスの数値 id（不正な値は null） */
export function parseId(value: string): number | null {
  if (!/^\d{1,10}$/.test(value)) return null;
  const id = Number(value);
  return id > 0 && id <= 2_147_483_647 ? id : null;
}
