'use client'

import { useEffect } from 'react'
import { useSubscriptionContext } from '@/context/SubscriptionContext'
import { loadSubscriptions, saveSubscriptions } from '@/lib/storage'
import { seedSubscriptions } from '@/lib/seed'
import StatsCard from '@/components/dashboard/StatsCard'
import SubscriptionList from '@/components/dashboard/SubscriptionList'
import UpcomingRenewals from '@/components/dashboard/UpcomingRenewals'
import {
  formatCurrency,
  totalMonthly,
  totalYearly,
  upcomingRenewals,
} from '@/lib/utils'
import { CreditCard, DollarSign, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { subscriptions, hydrated } = useSubscriptionContext()

  // Seed data on first load
  useEffect(() => {
    if (hydrated && subscriptions.length === 0) {
      const existing = loadSubscriptions()
      if (existing.length === 0) {
        saveSubscriptions(seedSubscriptions)
        window.location.reload()
      }
    }
  }, [hydrated, subscriptions.length])

  const monthly = totalMonthly(subscriptions)
  const yearly = totalYearly(subscriptions)
  const active = subscriptions.filter((s) => s.active).length
  const upcoming = upcomingRenewals(subscriptions, 30)
  const recent = [...subscriptions].reverse().slice(0, 6)

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-64 text-[#8b7ab8]">
        Loading...
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-[#8b7ab8] text-sm mt-1">Your subscription overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Monthly Spend"
          value={formatCurrency(monthly)}
          sub={`${active} active subs`}
          icon={DollarSign}
          iconColor="text-violet-400"
          iconBg="bg-violet-600/10"
        />
        <StatsCard
          label="Yearly Spend"
          value={formatCurrency(yearly)}
          sub="Projected annual"
          icon={TrendingUp}
          iconColor="text-blue-400"
          iconBg="bg-blue-600/10"
        />
        <StatsCard
          label="Active Subs"
          value={String(active)}
          sub="Currently tracking"
          icon={CreditCard}
          iconColor="text-cyan-400"
          iconBg="bg-cyan-600/10"
        />
        <StatsCard
          label="Due This Month"
          value={String(upcoming.length)}
          sub="Upcoming renewals"
          icon={Zap}
          iconColor="text-amber-400"
          iconBg="bg-amber-600/10"
        />
      </div>

      {/* Main content */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent subscriptions */}
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Subscriptions</h2>
            <Link href="/subscriptions" className="text-violet-400 text-sm hover:underline">
              View all
            </Link>
          </div>
          <SubscriptionList subscriptions={recent} />
        </div>

        {/* Upcoming renewals */}
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Upcoming Renewals</h2>
            <Link href="/reminders" className="text-violet-400 text-sm hover:underline">
              View all
            </Link>
          </div>
          <UpcomingRenewals subscriptions={upcoming.slice(0, 5)} />
        </div>
      </div>
    </div>
  )
}
