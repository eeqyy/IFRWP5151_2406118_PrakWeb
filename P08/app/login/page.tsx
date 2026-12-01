"use client"

import { useActionState } from "react"
import { loginAction } from "@/actions/auth"

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null)

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 px-4">
      <div className="max-w-md w-full bg-background dark:bg-zinc-800 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-700 p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">Masuk ke Akun</h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">Selamat datang kembali</p>
        </div>

        {state?.error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-background dark:bg-zinc-800 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-500 transition-colors"
              placeholder="nama@contoh.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-background dark:bg-zinc-800 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-zinc-500 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg py-2 font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Sedang memproses..." : "Masuk"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Belum punya akun?{" "}
          <a href="/register" className="font-medium text-zinc-900 dark:text-zinc-100 hover:underline">Daftar di sini</a>
        </p>
      </div>
    </div>
  )
}
