'use client'

import { useSubscriptionContext } from '@/context/SubscriptionContext'
import { useNotifications } from '@/hooks/useNotifications'
import { daysUntilRenewal, formatCurrency, formatDate, upcomingRenewals } from '@/lib/utils'
import { BILLING_CYCLE_LABELS } from '@/lib/types'
import { Bell, BellOff, CalendarCheck, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default function RemindersPage() {
  const { subscriptions, hydrated } = useSubscriptionContext()
  const { permission, requestPermission } = useNotifications()

  if (!hydrated) {
    return <div className="flex items-center justify-center h-64 text-[#8b7ab8]">Loading...</div>
  }

  const upcoming7 = upcomingRenewals(subscriptions, 7)
  const upcoming30 = upcomingRenewals(subscriptions, 30)
  const later = upcoming30.filter((s) => !upcoming7.find((u) => u.id === s.id))
  const allRenewals = [...subscriptions]
    .filter((s) => s.active)
    .sort((a, b) => daysUntilRenewal(a.nextRenewal) - daysUntilRenewal(b.nextRenewal))

  const RenewalRow = ({ sub }: { sub: (typeof subscriptions)[0] }) => {
    const days = daysUntilRenewal(sub.nextRenewal)
    const urgent = days <= 3
    const soon = days <= 7

    return (
      <Link
        href={`/subscriptions/${sub.id}/edit`}
        className="flex items-center gap-4 p-4 bg-[#1a1035] border border-[#2d1f5e] rounded-xl hover:border-violet-500/40 transition-colors"
      >
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ backgroundColor: sub.color + '22', border: `1px solid ${sub.color}44` }}
        >
          {sub.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium truncate">{sub.name}</p>
          <p className="text-[#8b7ab8] text-xs">
            {formatDate(sub.nextRenewal)} · {BILLING_CYCLE_LABELS[sub.billingCycle]}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-white font-semibold">{formatCurrency(sub.cost)}</p>
          <p
            className={`text-xs font-medium ${
              urgent ? 'text-red-400' : soon ? 'text-amber-400' : 'text-[#8b7ab8]'
            }`}
          >
            {days === 0 ? 'Today!' : days < 0 ? `${Math.abs(days)}d overdue` : `${days} day${days === 1 ? '' : 's'}`}
          </p>
        </div>
      </Link>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Reminders</h1>
          <p className="text-[#8b7ab8] text-sm mt-1">Upcoming renewal dates</p>
        </div>
        {/* Browser notification toggle */}
        <button
          onClick={permission === 'default' ? requestPermission : undefined}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm transition-colors ${
            permission === 'granted'
              ? 'border-green-500/40 bg-green-500/10 text-green-400'
              : permission === 'denied'
              ? 'border-red-500/40 bg-red-500/10 text-red-400 cursor-not-allowed'
              : 'border-[#2d1f5e] text-[#c4b5fd] hover:bg-white/5'
          }`}
          disabled={permission === 'denied' || permission === 'granted'}
        >
          {permission === 'granted' ? (
            <>
              <CheckCircle2 size={15} />
              Notifications On
            </>
          ) : permission === 'denied' ? (
            <>
              <BellOff size={15} />
              Blocked
            </>
          ) : (
            <>
              <Bell size={15} />
              Enable Notifications
            </>
          )}
        </button>
      </div>

      {/* Due this week */}
      {upcoming7.length > 0 && (
        <div>
          <h2 className="text-[#c4b5fd] text-sm font-medium mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
            Due This Week ({upcoming7.length})
          </h2>
          <div className="space-y-2">
            {upcoming7.map((sub) => (
              <RenewalRow key={sub.id} sub={sub} />
            ))}
          </div>
        </div>
      )}

      {/* Due this month */}
      {later.length > 0 && (
        <div>
          <h2 className="text-[#c4b5fd] text-sm font-medium mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
            Later This Month ({later.length})
          </h2>
          <div className="space-y-2">
            {later.map((sub) => (
              <RenewalRow key={sub.id} sub={sub} />
            ))}
          </div>
        </div>
      )}

      {/* All upcoming */}
      <div>
        <h2 className="text-[#c4b5fd] text-sm font-medium mb-3 flex items-center gap-2">
          <CalendarCheck size={14} />
          All Upcoming Renewals
        </h2>
        {allRenewals.length === 0 ? (
          <div className="text-center py-12 text-[#8b7ab8]">
            <Bell size={32} className="mx-auto mb-3 opacity-40" />
            <p>No active subscriptions to track</p>
            <Link href="/subscriptions/new" className="text-violet-400 hover:underline text-sm mt-2 block">
              Add a subscription →
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {allRenewals.map((sub) => (
              <RenewalRow key={sub.id} sub={sub} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
