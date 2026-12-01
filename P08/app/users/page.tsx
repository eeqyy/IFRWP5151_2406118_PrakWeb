import { getSession } from "@/lib/session"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function UsersPage() {
  const session = await getSession()

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  })

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Daftar Pengguna</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">Kelola data pengguna dalam sistem</p>
          </div>
          {session && (
            <Link href="/dashboard" className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Kembali ke Dashboard
            </Link>
          )}
        </div>

        <div className="bg-background dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-zinc-100 dark:bg-zinc-700 border-b border-zinc-200 dark:border-zinc-600">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase">No</th>
                <th className="px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase">Nama</th>
                <th className="px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase">Email</th>
                <th className="px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase">Role</th>
                <th className="px-6 py-3 text-xs font-medium text-zinc-500 dark:text-zinc-300 uppercase">Dibuat Pada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-zinc-500 dark:text-zinc-400">
                  Belum ada data pengguna.
                </td>
              </tr>
            ) : (
              users.map((user: { id: number; name: string; email: string; role: string; createdAt: Date }, index: number) => (
                <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">#{index + 1}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{user.name}</td>
                    <td className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2 py-1 rounded border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 font-medium capitalize">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">
                      {new Date(user.createdAt).toLocaleDateString("id-ID")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Total data: {users.length} pengguna
        </p>
      </div>
    </div>
  )
}
