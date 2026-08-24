'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [invitations, setInvitations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }
      setUser(session.user)
      loadInvitations(session.user.id)
    }
    checkAuth()
  }, [router])

  const loadInvitations = async (userId: string) => {
    const { data } = await supabase
      .from('invitations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (data) setInvitations(data)
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-pink-500">Viding Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <button onClick={handleLogout} className="text-sm text-red-500 hover:underline">Logout</button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Undangan Saya</h2>
          <a href="/templates" className="bg-pink-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-pink-600">
            + Buat Undangan
          </a>
        </div>

        {invitations.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl text-center">
            <p className="text-gray-500 mb-4">Belum ada undangan</p>
            <a href="/templates" className="text-pink-500 hover:underline">Pilih template pertama</a>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {invitations.map((inv) => (
              <div key={inv.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                  <span className="text-4xl">💒</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{inv.title}</h3>
                  <p className="text-sm text-gray-500">{inv.groom_name} & {inv.bride_name}</p>
                  <div className="flex gap-2 mt-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${inv.is_published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {inv.is_published ? 'Published' : 'Draft'}
                    </span>
                    <span className="text-xs text-gray-500">{inv.view_count} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
