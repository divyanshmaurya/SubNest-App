import type { Metadata } from 'next'
import './globals.css'
import { SubscriptionProvider } from '@/context/SubscriptionContext'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'
import AlertBanner from '@/components/ui/AlertBanner'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'SubNest — Subscription Manager',
  description: 'Track, manage, and save money on your subscriptions',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0f0a1e] text-white min-h-screen" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <SubscriptionProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex flex-col flex-1 min-w-0">
              <Header />
              <AlertBanner />
              <main className="flex-1 p-4 md:p-6 overflow-auto">
                {children}
              </main>
            </div>
          </div>
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1a1035',
                color: '#fff',
                border: '1px solid #2d1f5e',
              },
            }}
          />
        </SubscriptionProvider>
      </body>
    </html>
  )
}
