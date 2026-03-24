'use client'

import Link from 'next/link'
import { Subscription } from '@/lib/types'
import { formatCurrency, toMonthlyCost } from '@/lib/utils'
import { BILLING_CYCLE_LABELS } from '@/lib/types'

interface Props {
  subscriptions: Subscription[]
}

export default function SubscriptionList({ subscriptions }: Props) {
  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-10 text-[#8b7ab8]">
        <p className="text-lg mb-2">No subscriptions yet</p>
        <Link href="/subscriptions/new" className="text-violet-400 hover:underline text-sm">
          Add your first subscription →
        </Link>
      </div>
    )
  }

  return (
    <div className="divide-y divide-[#2d1f5e]">
      {subscriptions.map((sub) => (
        <Link
          key={sub.id}
          href={`/subscriptions/${sub.id}/edit`}
          className="flex items-center gap-3 py-3 hover:bg-white/[0.02] transition-colors rounded-lg px-2 -mx-2"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
            style={{ backgroundColor: sub.color + '22', border: `1px solid ${sub.color}44` }}
          >
            {sub.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{sub.name}</p>
            <p className="text-[#8b7ab8] text-xs">{BILLING_CYCLE_LABELS[sub.billingCycle]}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-white text-sm font-semibold">{formatCurrency(sub.cost)}</p>
            <p className="text-[#8b7ab8] text-xs">
              {formatCurrency(toMonthlyCost(sub.cost, sub.billingCycle))}/mo
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
