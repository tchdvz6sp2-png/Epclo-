import type { Metadata } from 'next'
import './globals.css'
import ResinCursor from '@/components/ResinCursor'

export const metadata: Metadata = {
  title: 'EPCLO - Luxury Wood & Epoxy Resin Furniture',
  description: 'Experience handcrafted furniture where nature meets artistry. Unique pieces crafted from solid wood and epoxy resin.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ResinCursor />
        {children}
      </body>
    </html>
  )
}
