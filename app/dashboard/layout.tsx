import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'İşletme Paneli — LUXERRAM',
  description: 'Projelerinizi, müşterilerinizi ve istatistiklerinizi yönetin.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
