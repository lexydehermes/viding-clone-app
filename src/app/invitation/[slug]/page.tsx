'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function InvitationPage() {
  const params = useParams()
  const [invitation, setInvitation] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadInvitation(params.slug as string)
  }, [params.slug])

  const loadInvitation = async (slug: string) => {
    const { data } = await supabase
      .from('invitations')
      .select('*, templates(*)')
      .eq('slug', slug)
      .eq('is_published', true)
      .single()
    
    if (data) {
      setInvitation(data)
      // Increment view count
      await supabase.rpc('increment_invitation_views', { inv_id: data.id })
    }
    setLoading(false)
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">Loading...</div>
  if (!invitation) return <div className="min-h-screen flex items-center justify-center">Undangan tidak ditemukan</div>

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden text-center p-12">
        <div className="text-6xl mb-6">💒</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{invitation.title}</h1>
        <p className="text-xl text-pink-500 mb-8">{invitation.groom_name} & {invitation.bride_name}</p>
        <div className="space-y-4 text-gray-600">
          {invitation.wedding_date && (
            <p className="flex items-center justify-center gap-2">
              <span>📅</span> {new Date(invitation.wedding_date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          )}
          {invitation.venue_name && (
            <p className="flex items-center justify-center gap-2">
              <span>📍</span> {invitation.venue_name}
            </p>
          )}
        </div>
        <a href={`/rsvp/${invitation.slug}`} className="inline-block mt-8 bg-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-600">
          RSVP
        </a>
      </div>
    </main>
  )
}
