'use client'

import { useParams } from 'next/navigation'
import SubscriptionForm from '@/components/subscriptions/SubscriptionForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useSubscriptionContext } from '@/context/SubscriptionContext'

export default function EditSubscriptionPage() {
  const params = useParams()
  const id = params.id as string
  const { getById } = useSubscriptionContext()
  const sub = getById(id)

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/subscriptions"
          className="p-2 rounded-lg border border-[#2d1f5e] text-[#c4b5fd] hover:bg-white/5 transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">
            {sub ? `Edit ${sub.name}` : 'Edit Subscription'}
          </h1>
          <p className="text-[#8b7ab8] text-sm">Update subscription details</p>
        </div>
      </div>
      <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-6">
        <SubscriptionForm existingId={id} />
      </div>
    </div>
  )
}
