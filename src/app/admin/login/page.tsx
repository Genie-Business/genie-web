"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { KeyRound, Loader2 } from "lucide-react";
import { loginAction } from "@/lib/server/actions";
import { DEMO_CREDENTIALS_HINT, DEMO_ACCOUNTS_HINT } from "@/lib/server/auth";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, undefined);
  const [email, setEmail] = useState(DEMO_CREDENTIALS_HINT.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS_HINT.password);

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="w-full max-w-sm">
        <div className="flex justify-center">
          <Image src="/logo/logo-horizontal.png" alt="GenieApps" width={150} height={42} className="h-9 w-auto" />
        </div>

        <div className="mt-8 rounded-xl3 border border-slate-heading/8 bg-white p-8 shadow-card">
          <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.14em] text-teal-600">
            <KeyRound className="size-4" />
            Admin
          </div>
          <h1 className="mt-3 font-display text-xl font-bold text-slate-heading">Sign in to the CMS</h1>

          <form action={formAction} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="text-[13px] font-semibold text-slate-heading">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-[13px] font-semibold text-slate-heading">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none"
              />
            </div>

            {state?.error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-[13px] text-red-700">{state.error}</p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-[14.5px] font-semibold text-ink transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              {isPending && <Loader2 className="size-4 animate-spin" />}
              Sign in
            </button>
          </form>

          <div className="mt-6 border-t border-slate-heading/8 pt-5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-slate-heading/40">
              Demo accounts — tap to fill
            </p>
            <div className="mt-3 space-y-2">
              {DEMO_ACCOUNTS_HINT.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-heading/10 bg-paper px-3.5 py-2.5 text-left transition-colors hover:border-teal-300 hover:bg-teal-50"
                >
                  <span className="text-[13px] text-slate-heading">{account.email}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-teal-600">
                    {account.role}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-[12.5px] leading-relaxed text-slate">
          Three shared demo accounts (Admin, Editor, Viewer) until real per-user auth (Better Auth/NextAuth) is
          connected to a database. See the README.
        </p>
      </div>
    </div>
  );
}
