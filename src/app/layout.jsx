import { Inter } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Sistem Akuntansi',
  description: 'Sistem Akuntansi untuk Ujian Akhir',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-white text-black`}>
          <main className="flex-1">
            {children}
          </main>
      </body>
    </html>
  )
}
