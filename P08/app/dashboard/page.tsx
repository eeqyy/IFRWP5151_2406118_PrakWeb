import { getSession } from "@/lib/session"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  const totalUser = await prisma.user.count()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">Selamat datang, {session.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 capitalize">
              {session.role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-background dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">Total Pengguna</p>
            <p className="text-3xl font-bold text-foreground mt-1">{totalUser}</p>
          </div>
          <div className="bg-background dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">Role Anda</p>
            <p className="text-3xl font-bold text-foreground mt-1 capitalize">{session.role}</p>
          </div>
          <div className="bg-background dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">Terakhir Login</p>
            <p className="text-3xl font-bold text-foreground mt-1 truncate">{new Date(session.loginAt).toLocaleString("id-ID")}</p>
          </div>
        </div>

        <div className="bg-background dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Informasi Akun</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Nama</p>
              <p className="text-foreground">{session.name}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Email</p>
              <p className="text-foreground">{session.email}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">ID Pengguna</p>
              <p className="text-foreground">#{session.id}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Dibuat Pada</p>
              <p className="text-foreground text-sm">—</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
