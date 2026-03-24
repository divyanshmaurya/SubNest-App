'use client'

import Link from 'next/link'
import { Bell, Menu, PlusCircle } from 'lucide-react'
import { useSubscriptionContext } from '@/context/SubscriptionContext'
import { renewingSoon } from '@/lib/utils'
import { useState } from 'react'
import MobileNav from './MobileNav'

export default function Header() {
  const { subscriptions } = useSubscriptionContext()
  const alerts = renewingSoon(subscriptions, 7)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#1a1035] border-b border-[#2d1f5e]">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded-lg hover:bg-white/10 text-[#c4b5fd]"
          >
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded bg-violet-600 flex items-center justify-center text-xs font-bold">
              SN
            </div>
            <span className="text-white font-semibold text-base">SubNest</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/reminders"
            className="relative p-2 rounded-lg hover:bg-white/10 text-[#c4b5fd]"
          >
            <Bell size={20} />
            {alerts.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
            )}
          </Link>
          <Link
            href="/subscriptions/new"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium transition-colors"
          >
            <PlusCircle size={16} />
            Add
          </Link>
        </div>
      </header>
      {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
    </>
  )
}
