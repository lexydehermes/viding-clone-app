'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function EditInvitationPage() {
  const params = useParams()
  const router = useRouter()
  const [invitation, setInvitation] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }
      loadInvitation(params.id as string)
    }
    checkAuth()
  }, [params.id, router])

  const loadInvitation = async (id: string) => {
    const { data } = await supabase
      .from('invitations')
      .select('*, templates(*)')
      .eq('id', id)
      .single()
    
    if (data) setInvitation(data)
    setLoading(false)
  }

  const updateInvitation = async (field: string, value: any) => {
    setInvitation({ ...invitation, [field]: value })
    await supabase
      .from('invitations')
      .update({ [field]: value, updated_at: new Date() })
      .eq('id', params.id)
  }

  const publishInvitation = async () => {
    await supabase
      .from('invitations')
      .update({ is_published: true })
      .eq('id', params.id)
    setInvitation({ ...invitation, is_published: true })
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (!invitation) return <div>Not found</div>

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-pink-500">Edit Undangan</h1>
          <div className="flex gap-4">
            <a href={`/invitation/${invitation.slug}`} target="_blank" className="text-sm text-pink-500 hover:underline">
              Preview
            </a>
            <button
              onClick={publishInvitation}
              disabled={invitation.is_published}
              className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
            >
              {invitation.is_published ? 'Published' : 'Publish'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Judul</label>
              <input
                type="text"
                value={invitation.title}
                onChange={(e) => updateInvitation('title', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Pengantin Pria</label>
                <input
                  type="text"
                  value={invitation.groom_name || ''}
                  onChange={(e) => updateInvitation('groom_name', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Pengantin Wanita</label>
                <input
                  type="text"
                  value={invitation.bride_name || ''}
                  onChange={(e) => updateInvitation('bride_name', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Pernikahan</label>
              <input
                type="date"
                value={invitation.wedding_date || ''}
                onChange={(e) => updateInvitation('wedding_date', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama Venue</label>
              <input
                type="text"
                value={invitation.venue_name || ''}
                onChange={(e) => updateInvitation('venue_name', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Alamat Venue</label>
              <textarea
                value={invitation.venue_address || ''}
                onChange={(e) => updateInvitation('venue_address', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
                rows={3}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
