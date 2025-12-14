import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TeacherHub - Community Forum for K-12 Educators',
  description: 'Connect with fellow teachers, share resources, and discuss teaching strategies',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Get user from Supabase auth session
  const user = null;

  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation user={user} />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-50 border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-sm text-gray-600">
              <p>&copy; {new Date().getFullYear()} TeacherHub. A community for K-12 educators.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
