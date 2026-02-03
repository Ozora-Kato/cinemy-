import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CINEMY - Personal Cinema Archive',
  description: '感情や記憶とともに映画を保存する、個人用シネマアーカイブ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
