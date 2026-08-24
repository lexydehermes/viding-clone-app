import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Viding Clone - Undangan Digital',
  description: 'Platform undangan digital terbaik',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
