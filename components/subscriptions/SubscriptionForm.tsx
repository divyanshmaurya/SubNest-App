'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BillingCycle, Category, Subscription, BILLING_CYCLE_LABELS, CATEGORY_LABELS } from '@/lib/types'
import { useSubscriptionContext } from '@/context/SubscriptionContext'
import toast from 'react-hot-toast'
import { addMonths } from 'date-fns'

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#22c55e', '#06b6d4', '#3b82f6', '#6366f1',
  '#8b5cf6', '#ec4899', '#7c3aed', '#14b8a6',
]

const ICONS = ['📺', '🎵', '🎬', '🎮', '🏋️', '📰', '☁️', '🐙', '🎨', '📧', '🔒', '💼', '📱', '🌐', '🤖', '📊']

interface Props {
  existingId?: string
}

export default function SubscriptionForm({ existingId }: Props) {
  const router = useRouter()
  const { addSubscription, updateSubscription, getById } = useSubscriptionContext()

  const existing = existingId ? getById(existingId) : undefined

  const [name, setName] = useState(existing?.name ?? '')
  const [cost, setCost] = useState(existing?.cost.toString() ?? '')
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(existing?.billingCycle ?? 'monthly')
  const [category, setCategory] = useState<Category>(existing?.category ?? 'other')
  const [nextRenewal, setNextRenewal] = useState(
    existing?.nextRenewal
      ? existing.nextRenewal.split('T')[0]
      : addMonths(new Date(), 1).toISOString().split('T')[0]
  )
  const [color, setColor] = useState(existing?.color ?? '#7c3aed')
  const [icon, setIcon] = useState(existing?.icon ?? '📦')
  const [notes, setNotes] = useState(existing?.notes ?? '')

  const isEditing = !!existingId

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const costNum = parseFloat(cost)
    if (!name.trim() || isNaN(costNum) || costNum <= 0) {
      toast.error('Please fill in all required fields')
      return
    }

    const data = {
      name: name.trim(),
      cost: costNum,
      billingCycle,
      category,
      nextRenewal: new Date(nextRenewal).toISOString(),
      color,
      icon,
      notes: notes.trim() || undefined,
      active: existing?.active ?? true,
    }

    if (isEditing) {
      updateSubscription(existingId, data)
      toast.success('Subscription updated!')
    } else {
      addSubscription(data)
      toast.success('Subscription added!')
    }
    router.push('/subscriptions')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm text-[#c4b5fd] mb-1.5">Name *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Netflix, Spotify..."
          required
          className="w-full bg-[#0f0a1e] border border-[#2d1f5e] rounded-lg px-3 py-2.5 text-white text-sm placeholder:text-[#4c3a7a] focus:outline-none focus:border-violet-500 transition-colors"
        />
      </div>

      {/* Cost + Billing Cycle */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[#c4b5fd] mb-1.5">Cost (USD) *</label>
          <input
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            type="number"
            step="0.01"
            min="0.01"
            placeholder="9.99"
            required
            className="w-full bg-[#0f0a1e] border border-[#2d1f5e] rounded-lg px-3 py-2.5 text-white text-sm placeholder:text-[#4c3a7a] focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm text-[#c4b5fd] mb-1.5">Billing Cycle</label>
          <select
            value={billingCycle}
            onChange={(e) => setBillingCycle(e.target.value as BillingCycle)}
            className="w-full bg-[#0f0a1e] border border-[#2d1f5e] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors"
          >
            {(Object.entries(BILLING_CYCLE_LABELS) as [BillingCycle, string][]).map(([val, label]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category + Renewal */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[#c4b5fd] mb-1.5">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full bg-[#0f0a1e] border border-[#2d1f5e] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors"
          >
            {(Object.entries(CATEGORY_LABELS) as [Category, string][]).map(([val, label]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-[#c4b5fd] mb-1.5">Next Renewal</label>
          <input
            value={nextRenewal}
            onChange={(e) => setNextRenewal(e.target.value)}
            type="date"
            required
            className="w-full bg-[#0f0a1e] border border-[#2d1f5e] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>
      </div>

      {/* Icon picker */}
      <div>
        <label className="block text-sm text-[#c4b5fd] mb-1.5">Icon</label>
        <div className="flex flex-wrap gap-2">
          {ICONS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => setIcon(em)}
              className={`w-9 h-9 rounded-lg text-lg flex items-center justify-center transition-all ${
                icon === em
                  ? 'bg-violet-600/30 ring-2 ring-violet-500'
                  : 'bg-[#0f0a1e] border border-[#2d1f5e] hover:border-violet-500'
              }`}
            >
              {em}
            </button>
          ))}
        </div>
      </div>

      {/* Color picker */}
      <div>
        <label className="block text-sm text-[#c4b5fd] mb-1.5">Color</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full transition-all ${
                color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1a1035] scale-110' : 'hover:scale-105'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm text-[#c4b5fd] mb-1.5">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any notes about this subscription..."
          rows={3}
          className="w-full bg-[#0f0a1e] border border-[#2d1f5e] rounded-lg px-3 py-2.5 text-white text-sm placeholder:text-[#4c3a7a] focus:outline-none focus:border-violet-500 transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 py-2.5 rounded-lg border border-[#2d1f5e] text-[#c4b5fd] text-sm hover:bg-white/5 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium transition-colors"
        >
          {isEditing ? 'Save Changes' : 'Add Subscription'}
        </button>
      </div>
    </form>
  )
}
