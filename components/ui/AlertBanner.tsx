'use client'

import Link from 'next/link'
import { AlertTriangle, X } from 'lucide-react'
import { useSubscriptionContext } from '@/context/SubscriptionContext'
import { renewingSoon } from '@/lib/utils'
import { useState } from 'react'

export default function AlertBanner() {
  const { subscriptions } = useSubscriptionContext()
  const [dismissed, setDismissed] = useState(false)
  const alerts = renewingSoon(subscriptions, 7)

  if (alerts.length === 0 || dismissed) return null

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-amber-500/10 border-b border-amber-500/20 text-amber-300 text-sm">
      <div className="flex items-center gap-2">
        <AlertTriangle size={16} className="shrink-0" />
        <span>
          <strong>{alerts.length}</strong> subscription{alerts.length > 1 ? 's' : ''} renewing within 7 days.{' '}
          <Link href="/reminders" className="underline hover:text-amber-200">
            View reminders
          </Link>
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="shrink-0 p-0.5 hover:text-amber-200"
      >
        <X size={15} />
      </button>
    </div>
  )
}
