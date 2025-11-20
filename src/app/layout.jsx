import "@/styles/globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <div className="flex h-screen w-full overflow-hidden">
          {/* Sidebar */}
          <Sidebar />


          <div className="flex flex-1 flex-col">
            {/* Navbar */}
            <Navbar />


            {/* Page Content */}
            <main className="p-6 overflow-y-auto">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}