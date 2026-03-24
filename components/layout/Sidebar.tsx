'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  Bell,
  PlusCircle,
} from 'lucide-react'

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/reminders', label: 'Reminders', icon: Bell },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-[#1a1035] border-r border-[#2d1f5e] px-4 py-6 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-sm font-bold">
          SN
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">SubNest</span>
      </div>

      {/* Nav */}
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

      {/* Add new */}
      <Link
        href="/subscriptions/new"
        className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors mt-4"
      >
        <PlusCircle size={18} />
        Add Subscription
      </Link>
    </aside>
  )
}
