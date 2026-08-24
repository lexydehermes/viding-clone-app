'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function TemplatesPage() {
  const router = useRouter()
  const [templates, setTemplates] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }
      loadTemplates()
    }
    checkAuth()
  }, [router])

  const loadTemplates = async () => {
    const { data } = await supabase
      .from('templates')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: true })
    
    if (data) setTemplates(data)
    setLoading(false)
  }

  const selectTemplate = async (templateId: number) => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return

    const { data, error } = await supabase
      .from('invitations')
      .insert({
        user_id: session.user.id,
        template_id: templateId,
        title: 'Undangan Baru',
        slug: `inv-${Date.now()}`,
      })
      .select()
      .single()

    if (data) {
      router.push(`/dashboard/invitations/${data.id}/edit`)
    }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-pink-500">Pilih Template</h1>
          <a href="/dashboard" className="text-sm text-gray-500 hover:underline">Kembali</a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => selectTemplate(template.id)}
              className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                {template.image_url ? (
                  <img src={template.image_url} alt={template.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl">💒</span>
                )}
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm">{template.name}</h3>
                <p className="text-xs text-gray-500">{template.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
