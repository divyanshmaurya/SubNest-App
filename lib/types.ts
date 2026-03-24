export type BillingCycle = 'monthly' | 'yearly' | 'weekly' | 'quarterly'

export type Category =
  | 'streaming'
  | 'productivity'
  | 'cloud'
  | 'fitness'
  | 'gaming'
  | 'news'
  | 'other'

export interface Subscription {
  id: string
  name: string
  cost: number
  billingCycle: BillingCycle
  category: Category
  nextRenewal: string // ISO date string
  color: string // hex for card accent
  icon: string // emoji
  notes?: string
  createdAt: string
  active: boolean
}

export const CATEGORY_LABELS: Record<Category, string> = {
  streaming: 'Streaming',
  productivity: 'Productivity',
  cloud: 'Cloud Storage',
  fitness: 'Fitness',
  gaming: 'Gaming',
  news: 'News & Media',
  other: 'Other',
}

export const CATEGORY_COLORS: Record<Category, string> = {
  streaming: '#ef4444',
  productivity: '#3b82f6',
  cloud: '#06b6d4',
  fitness: '#22c55e',
  gaming: '#f59e0b',
  news: '#8b5cf6',
  other: '#6b7280',
}

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  weekly: 'Weekly',
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  yearly: 'Yearly',
}
