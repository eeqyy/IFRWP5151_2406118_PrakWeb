import Link from "next/link"
import { getSession } from "@/lib/session"

export default async function Home() {
  const session = await getSession()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-900 px-4">
      <div className="max-w-3xl text-center bg-background dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-700 p-10">
        <h1 className="text-4xl font-bold text-foreground mb-4">Selamat Datang</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-8">
          Sistem manajemen pengguna P08. Kelola daftar, masuk, dan keluar dari akun Anda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!session ? (
            <>
              <Link
                href="/login"
                className="flex-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="flex-1 border border-zinc-300 dark:border-zinc-600 text-zinc-600 dark:text-zinc-300 px-6 py-3 rounded-xl font-medium hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
              >
                Daftar
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/dashboard"
                className="flex-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Dashboard
              </Link>
              <Link
                href="/users"
                className="flex-1 border border-zinc-300 dark:border-zinc-600 text-zinc-600 dark:text-zinc-300 px-6 py-3 rounded-xl font-medium hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
              >
                Daftar Pengguna
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
