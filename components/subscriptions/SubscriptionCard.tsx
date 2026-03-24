'use client'

import Link from 'next/link'
import { Subscription, BILLING_CYCLE_LABELS, CATEGORY_LABELS } from '@/lib/types'
import { daysUntilRenewal, formatCurrency, formatDate, toMonthlyCost } from '@/lib/utils'
import { Edit2, Pause, Play, Trash2 } from 'lucide-react'

interface Props {
  sub: Subscription
  onToggleActive: (id: string) => void
  onDelete: (id: string) => void
}

export default function SubscriptionCard({ sub, onToggleActive, onDelete }: Props) {
  const days = daysUntilRenewal(sub.nextRenewal)
  const urgent = days >= 0 && days <= 7

  return (
    <div
      className={`bg-[#1a1035] border rounded-xl p-4 transition-all ${
        sub.active ? 'border-[#2d1f5e]' : 'border-[#1d1540] opacity-60'
      }`}
    >
      {/* Top row */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ backgroundColor: sub.color + '22', border: `1px solid ${sub.color}44` }}
        >
          {sub.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold truncate">{sub.name}</p>
          <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-white/10 text-[#c4b5fd] mt-0.5">
            {CATEGORY_LABELS[sub.category]}
          </span>
        </div>
        <div className="text-right shrink-0">
          <p className="text-white font-bold">{formatCurrency(sub.cost)}</p>
          <p className="text-[#8b7ab8] text-xs">{BILLING_CYCLE_LABELS[sub.billingCycle]}</p>
        </div>
      </div>

      {/* Monthly equiv */}
      <div className="flex items-center justify-between text-sm mb-3">
        <span className="text-[#8b7ab8]">Monthly equiv.</span>
        <span className="text-[#c4b5fd] font-medium">
          {formatCurrency(toMonthlyCost(sub.cost, sub.billingCycle))}/mo
        </span>
      </div>

      {/* Renewal */}
      <div className="flex items-center justify-between text-sm mb-4">
        <span className="text-[#8b7ab8]">Next renewal</span>
        <span className={`font-medium ${urgent && sub.active ? 'text-amber-400' : 'text-[#c4b5fd]'}`}>
          {formatDate(sub.nextRenewal)}
          {sub.active && days >= 0 && days <= 30 && (
            <span className="ml-1 text-xs">({days === 0 ? 'today' : `${days}d`})</span>
          )}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Link
          href={`/subscriptions/${sub.id}/edit`}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-[#2d1f5e] text-[#c4b5fd] text-xs hover:bg-white/5 transition-colors"
        >
          <Edit2 size={13} />
          Edit
        </Link>
        <button
          onClick={() => onToggleActive(sub.id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-[#2d1f5e] text-[#c4b5fd] text-xs hover:bg-white/5 transition-colors"
        >
          {sub.active ? <Pause size={13} /> : <Play size={13} />}
          {sub.active ? 'Pause' : 'Resume'}
        </button>
        <button
          onClick={() => onDelete(sub.id)}
          className="p-1.5 rounded-lg border border-[#2d1f5e] text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}
