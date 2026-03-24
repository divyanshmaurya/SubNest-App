'use client'

import { useCallback, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { loadSubscriptions, saveSubscriptions } from '@/lib/storage'
import { Subscription } from '@/lib/types'

export function useSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setSubscriptions(loadSubscriptions())
    setHydrated(true)
  }, [])

  const persist = useCallback((updated: Subscription[]) => {
    setSubscriptions(updated)
    saveSubscriptions(updated)
  }, [])

  const addSubscription = useCallback(
    (data: Omit<Subscription, 'id' | 'createdAt'>) => {
      const sub: Subscription = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      }
      persist([...subscriptions, sub])
      return sub
    },
    [subscriptions, persist]
  )

  const updateSubscription = useCallback(
    (id: string, data: Partial<Omit<Subscription, 'id' | 'createdAt'>>) => {
      const updated = subscriptions.map((s) => (s.id === id ? { ...s, ...data } : s))
      persist(updated)
    },
    [subscriptions, persist]
  )

  const deleteSubscription = useCallback(
    (id: string) => {
      persist(subscriptions.filter((s) => s.id !== id))
    },
    [subscriptions, persist]
  )

  const toggleActive = useCallback(
    (id: string) => {
      const updated = subscriptions.map((s) =>
        s.id === id ? { ...s, active: !s.active } : s
      )
      persist(updated)
    },
    [subscriptions, persist]
  )

  const getById = useCallback(
    (id: string) => subscriptions.find((s) => s.id === id),
    [subscriptions]
  )

  return {
    subscriptions,
    hydrated,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    toggleActive,
    getById,
  }
}
