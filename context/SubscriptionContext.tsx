'use client'

import React, { createContext, useContext } from 'react'
import { useSubscriptions } from '@/hooks/useSubscriptions'
import { Subscription } from '@/lib/types'

interface SubscriptionContextValue {
  subscriptions: Subscription[]
  hydrated: boolean
  addSubscription: (data: Omit<Subscription, 'id' | 'createdAt'>) => Subscription
  updateSubscription: (id: string, data: Partial<Omit<Subscription, 'id' | 'createdAt'>>) => void
  deleteSubscription: (id: string) => void
  toggleActive: (id: string) => void
  getById: (id: string) => Subscription | undefined
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null)

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const value = useSubscriptions()
  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}

export function useSubscriptionContext() {
  const ctx = useContext(SubscriptionContext)
  if (!ctx) throw new Error('useSubscriptionContext must be used inside SubscriptionProvider')
  return ctx
}
