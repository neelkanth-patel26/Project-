import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dhruv Nayak - Creative Director & Product Designer',
  description: 'Product designer focused on building clean, intuitive interfaces that solve real-world problems.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
