import './globals.css'
import { ReactNode } from 'react'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'My Next.js Website',
  description: 'Built with Next.js 15, TypeScript & Tailwind CSS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="pt-20 px-4 max-w-5xl mx-auto">{children}</main>
      </body>
    </html>
  )
}
