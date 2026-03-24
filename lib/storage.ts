import { Subscription } from './types'

const STORAGE_KEY = 'subnest_subscriptions'

export function loadSubscriptions(): Subscription[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Subscription[]
  } catch {
    return []
  }
}

export function saveSubscriptions(subs: Subscription[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subs))
}
