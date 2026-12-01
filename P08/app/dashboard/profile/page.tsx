import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"

export default async function ProfilePage() {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Profil Saya</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">Informasi akun pengguna</p>
          </div>
          <a
            href="/dashboard"
            className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Kembali ke Dashboard
          </a>
        </div>

        <div className="bg-background dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Nama Lengkap</p>
              <p className="text-foreground text-lg">{session.name}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">NIM</p>
              <p className="text-foreground text-lg">{session.nim ?? "—"}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Email</p>
              <p className="text-foreground text-lg">{session.email}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Hak Akses</p>
              <p className="text-foreground text-lg capitalize">{session.role}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">ID Pengguna</p>
              <p className="text-foreground text-lg">#{session.id}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-medium">Terakhir Login</p>
              <p className="text-foreground text-lg">{new Date(session.loginAt).toLocaleString("id-ID")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
