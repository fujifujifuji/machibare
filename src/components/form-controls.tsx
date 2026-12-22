import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900";

export const submitClass =
  "rounded-md bg-red-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60";

export function Field({
  label,
  htmlFor,
  required,
  hint,
  errors,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  errors?: string[];
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-bold text-zinc-800">
        {label}
        {required ? (
          <span className="ml-1.5 rounded bg-red-600 px-1.5 py-0.5 text-[10px] text-white">
            必須
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-zinc-500">任意</span>
        )}
      </label>
      {children}
      {hint && <p className="text-xs text-zinc-500">{hint}</p>}
      {errors?.map((error) => (
        <p key={error} className="text-xs font-medium text-red-600">
          {error}
        </p>
      ))}
    </div>
  );
}

export function FormMessage({
  status,
  message,
}: {
  status: "idle" | "error" | "success";
  message?: string;
}) {
  if (!message) return null;
  const color =
    status === "error"
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-emerald-200 bg-emerald-50 text-emerald-700";
  return (
    <p role="status" className={`rounded-md border px-3 py-2 text-sm ${color}`}>
      {message}
    </p>
  );
}
