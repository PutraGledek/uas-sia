"use client";
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'

// export const metadata = {
//   title: 'Sistem Akuntansi',
//   description: 'Sistem Akuntansi untuk Ujian Akhir',
// }

export default function OwnerLayout({ children }) {
  return (
    <div className="flex min-h-screen">
       <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
