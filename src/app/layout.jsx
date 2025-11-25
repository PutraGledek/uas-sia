import "@/styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Root layout hanya wrapper global */}
        {children}
      </body>
    </html>
  );
}
