'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSubscriptionContext } from '@/context/SubscriptionContext'
import SubscriptionCard from '@/components/subscriptions/SubscriptionCard'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { PlusCircle, Search } from 'lucide-react'
import toast from 'react-hot-toast'
import { Category, CATEGORY_LABELS } from '@/lib/types'

export default function SubscriptionsPage() {
  const { subscriptions, deleteSubscription, toggleActive, hydrated } = useSubscriptionContext()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all')
  const [filterActive, setFilterActive] = useState<'all' | 'active' | 'paused'>('all')

  const handleDelete = (id: string) => {
    deleteSubscription(id)
    setDeleteId(null)
    toast.success('Subscription deleted')
  }

  const filtered = subscriptions
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => filterCategory === 'all' || s.category === filterCategory)
    .filter((s) => {
      if (filterActive === 'active') return s.active
      if (filterActive === 'paused') return !s.active
      return true
    })

  if (!hydrated) {
    return <div className="flex items-center justify-center h-64 text-[#8b7ab8]">Loading...</div>
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Subscriptions</h1>
          <p className="text-[#8b7ab8] text-sm mt-1">
            {subscriptions.filter((s) => s.active).length} active · {subscriptions.length} total
          </p>
        </div>
        <Link
          href="/subscriptions/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium transition-colors"
        >
          <PlusCircle size={16} />
          Add New
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4c3a7a]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subscriptions..."
            className="w-full bg-[#1a1035] border border-[#2d1f5e] rounded-lg pl-8 pr-3 py-2 text-white text-sm placeholder:text-[#4c3a7a] focus:outline-none focus:border-violet-500"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as Category | 'all')}
          className="bg-[#1a1035] border border-[#2d1f5e] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-violet-500"
        >
          <option value="all">All Categories</option>
          {(Object.entries(CATEGORY_LABELS) as [Category, string][]).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>
        <select
          value={filterActive}
          onChange={(e) => setFilterActive(e.target.value as 'all' | 'active' | 'paused')}
          className="bg-[#1a1035] border border-[#2d1f5e] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-violet-500"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
        </select>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-[#8b7ab8]">
          <p className="text-lg mb-2">
            {subscriptions.length === 0 ? 'No subscriptions yet' : 'No results found'}
          </p>
          {subscriptions.length === 0 && (
            <Link href="/subscriptions/new" className="text-violet-400 hover:underline text-sm">
              Add your first subscription →
            </Link>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((sub) => (
            <SubscriptionCard
              key={sub.id}
              sub={sub}
              onToggleActive={toggleActive}
              onDelete={(id) => setDeleteId(id)}
            />
          ))}
        </div>
      )}

      {deleteId && (
        <ConfirmModal
          title="Delete Subscription"
          description="This will permanently remove this subscription. This action cannot be undone."
          onConfirm={() => handleDelete(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}
