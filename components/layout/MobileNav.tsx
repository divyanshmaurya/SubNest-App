'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, LayoutDashboard, CreditCard, BarChart3, Bell, PlusCircle } from 'lucide-react'
import { useEffect } from 'react'

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/reminders', label: 'Reminders', icon: Bell },
]

export default function MobileNav({ onClose }: { onClose: () => void }) {
  const pathname = usePathname()

  useEffect(() => {
    onClose()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative flex flex-col w-64 bg-[#1a1035] border-r border-[#2d1f5e] px-4 py-6 z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-violet-600 flex items-center justify-center text-xs font-bold">SN</div>
            <span className="text-white font-semibold">SubNest</span>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-white/10 text-[#c4b5fd]">
            <X size={20} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-violet-600/20 text-violet-300 font-medium'
                    : 'text-[#8b7ab8] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            )
          })}
        </nav>
        <Link
          href="/subscriptions/new"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors mt-4"
        >
          <PlusCircle size={18} />
          Add Subscription
        </Link>
      </div>
    </div>
  )
}
