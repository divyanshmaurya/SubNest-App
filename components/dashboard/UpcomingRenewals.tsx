'use client'

import Link from 'next/link'
import { Subscription } from '@/lib/types'
import { daysUntilRenewal, formatCurrency, formatDate } from '@/lib/utils'
import { CalendarClock } from 'lucide-react'

interface Props {
  subscriptions: Subscription[]
}

export default function UpcomingRenewals({ subscriptions }: Props) {
  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-6 text-[#8b7ab8] text-sm">
        No renewals in the next 30 days
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {subscriptions.map((sub) => {
        const days = daysUntilRenewal(sub.nextRenewal)
        const urgent = days <= 3
        return (
          <Link
            key={sub.id}
            href={`/subscriptions/${sub.id}/edit`}
            className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors border border-[#2d1f5e]"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0"
              style={{ backgroundColor: sub.color + '22' }}
            >
              {sub.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{sub.name}</p>
              <p className="text-[#8b7ab8] text-xs">{formatDate(sub.nextRenewal)}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-white text-sm font-semibold">{formatCurrency(sub.cost)}</p>
              <p className={`text-xs font-medium ${urgent ? 'text-red-400' : 'text-amber-400'}`}>
                {days === 0 ? 'Today' : `${days}d`}
              </p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
