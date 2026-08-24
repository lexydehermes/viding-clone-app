'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function RsvpPage() {
  const params = useParams()
  const [invitation, setInvitation] = useState<any>(null)
  const [name, setName] = useState('')
  const [totalGuests, setTotalGuests] = useState(1)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadInvitation(params.slug as string)
  }, [params.slug])

  const loadInvitation = async (slug: string) => {
    const { data } = await supabase
      .from('invitations')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single()
    
    if (data) setInvitation(data)
    setLoading(false)
  }

  const submitRsvp = async (e: React.FormEvent) => {
    e.preventDefault()
    await supabase.from('guests').insert({
      invitation_id: invitation.id,
      name,
      total_guests: totalGuests,
      message,
      is_attending: true,
    })
    setSubmitted(true)
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (!invitation) return <div className="min-h-screen flex items-center justify-center">Undangan tidak ditemukan</div>

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Terima Kasih!</h1>
          <p className="text-gray-600">RSVP kamu sudah terkirim</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-center mb-6">RSVP</h1>
        <p className="text-center text-gray-600 mb-8">{invitation.title}</p>
        <form onSubmit={submitRsvp} className="space-y-4">
          <input
            type="text"
            placeholder="Nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg"
            required
          />
          <select
            value={totalGuests}
            onChange={(e) => setTotalGuests(Number(e.target.value))}
            className="w-full px-4 py-3 border rounded-lg"
          >
            {[1, 2, 3, 4, 5].map(n => (
              <option key={n} value={n}>{n} orang</option>
            ))}
          </select>
          <textarea
            placeholder="Pesan (opsional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg"
            rows={3}
          />
          <button type="submit" className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600">
            Konfirmasi Kehadiran
          </button>
        </form>
      </div>
    </main>
  )
}
