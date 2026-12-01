import Link from "next/link"
import { getSession } from "@/lib/session"
import { logoutAction } from "@/actions/auth"

export default async function Navbar() {
  const session = await getSession()

  return (
    <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-background dark:bg-zinc-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground tracking-tight">P08</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase">Sistem</span>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!session ? (
              <>
                <Link href="/login" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium">Masuk</Link>
                <Link href="/register" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium">Daftar</Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium">Dashboard</Link>
                <Link href="/users" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium">Daftar Pengguna</Link>
                <Link href="/dashboard/profile" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium">Profil</Link>
                <form action={logoutAction} className="inline">
                  <button
                    type="submit"
                    className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium underline underline-offset-4"
                  >
                    Keluar
                  </button>
                </form>
              </>
            )}
          </div>

          {session && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-500 dark:text-zinc-400 capitalize">{session.name}</span>
              <span className="text-xs px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 capitalize">{session.role}</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
