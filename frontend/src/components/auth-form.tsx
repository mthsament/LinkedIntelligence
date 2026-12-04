"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Sparkles } from "lucide-react";
import type { AuthState } from "@/app/auth/actions";

export function AuthForm({
  title,
  action,
  submitLabel,
  altHref,
  altText,
  autoComplete,
}: {
  title: string;
  action: (state: AuthState, formData: FormData) => Promise<AuthState>;
  submitLabel: string;
  altHref: string;
  altText: string;
  autoComplete: "current-password" | "new-password";
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <main className="min-h-screen grid place-items-center p-4">
      <form action={formAction} className="glass fade-up w-full max-w-sm rounded-2xl p-8 space-y-5">
        <div className="flex items-center gap-2 text-violet-300">
          <Sparkles className="size-5" />
          <span className="font-semibold">LinkedIn Intelligence</span>
        </div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <label className="block space-y-1 text-sm">
          E-mail
          <input name="email" type="email" required autoComplete="email"
            className="w-full rounded-lg bg-black/30 border border-violet-400/20 px-3 py-2 outline-none focus:border-violet-400" />
        </label>
        <label className="block space-y-1 text-sm">
          Senha
          <input name="password" type="password" required minLength={8} autoComplete={autoComplete}
            className="w-full rounded-lg bg-black/30 border border-violet-400/20 px-3 py-2 outline-none focus:border-violet-400" />
        </label>
        {state.error && <p role="alert" className="text-sm text-red-400">{state.error}</p>}
        {state.message && <p className="text-sm text-emerald-400">{state.message}</p>}
        <button disabled={pending}
          className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 py-2 font-medium disabled:opacity-60">
          {pending ? "Aguarde..." : submitLabel}
        </button>
        <Link href={altHref} className="block text-center text-sm text-violet-300 hover:underline">{altText}</Link>
      </form>
    </main>
  );
}
