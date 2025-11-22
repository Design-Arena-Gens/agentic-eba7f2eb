import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Comment utiliser Claude Code',
  description: 'Guide interactif pour utiliser Claude Code efficacement',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
