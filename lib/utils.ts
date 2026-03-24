import { addDays, addMonths, addWeeks, addYears, differenceInDays, format, parseISO } from 'date-fns'
import { BillingCycle, Subscription } from './types'

/** Convert any billing cycle cost to monthly equivalent */
export function toMonthlyCost(cost: number, cycle: BillingCycle): number {
  switch (cycle) {
    case 'weekly':
      return (cost * 52) / 12
    case 'monthly':
      return cost
    case 'quarterly':
      return cost / 3
    case 'yearly':
      return cost / 12
  }
}

/** Convert any billing cycle cost to yearly equivalent */
export function toYearlyCost(cost: number, cycle: BillingCycle): number {
  switch (cycle) {
    case 'weekly':
      return cost * 52
    case 'monthly':
      return cost * 12
    case 'quarterly':
      return cost * 4
    case 'yearly':
      return cost
  }
}

/** Total monthly spend across active subscriptions */
export function totalMonthly(subs: Subscription[]): number {
  return subs
    .filter((s) => s.active)
    .reduce((acc, s) => acc + toMonthlyCost(s.cost, s.billingCycle), 0)
}

/** Total yearly spend across active subscriptions */
export function totalYearly(subs: Subscription[]): number {
  return subs
    .filter((s) => s.active)
    .reduce((acc, s) => acc + toYearlyCost(s.cost, s.billingCycle), 0)
}

/** Days until next renewal (can be negative if past due) */
export function daysUntilRenewal(nextRenewal: string): number {
  return differenceInDays(parseISO(nextRenewal), new Date())
}

/** Subscriptions renewing within N days */
export function renewingSoon(subs: Subscription[], days = 7): Subscription[] {
  return subs
    .filter((s) => s.active)
    .filter((s) => {
      const d = daysUntilRenewal(s.nextRenewal)
      return d >= 0 && d <= days
    })
    .sort((a, b) => daysUntilRenewal(a.nextRenewal) - daysUntilRenewal(b.nextRenewal))
}

/** Advance a renewal date by one billing cycle */
export function advanceRenewal(date: string, cycle: BillingCycle): string {
  const d = parseISO(date)
  switch (cycle) {
    case 'weekly':
      return addWeeks(d, 1).toISOString()
    case 'monthly':
      return addMonths(d, 1).toISOString()
    case 'quarterly':
      return addMonths(d, 3).toISOString()
    case 'yearly':
      return addYears(d, 1).toISOString()
  }
}

/** Format a currency value */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/** Format a date for display */
export function formatDate(iso: string): string {
  return format(parseISO(iso), 'MMM d, yyyy')
}

/** Generate monthly spend data for the last N months */
export function monthlySpendHistory(
  subs: Subscription[],
  months = 6
): { month: string; amount: number }[] {
  const result: { month: string; amount: number }[] = []
  const now = new Date()

  for (let i = months - 1; i >= 0; i--) {
    const d = addMonths(now, -i)
    const label = format(d, 'MMM')
    const amount = subs
      .filter((s) => s.active)
      .reduce((acc, s) => acc + toMonthlyCost(s.cost, s.billingCycle), 0)
    result.push({ month: label, amount: parseFloat(amount.toFixed(2)) })
  }

  return result
}

/** Generate next N months projected spend */
export function monthlySpendForecast(
  subs: Subscription[],
  months = 12
): { month: string; amount: number }[] {
  const result: { month: string; amount: number }[] = []
  const now = new Date()

  for (let i = 0; i < months; i++) {
    const d = addMonths(now, i)
    const label = format(d, 'MMM yy')
    const amount = subs
      .filter((s) => s.active)
      .reduce((acc, s) => acc + toMonthlyCost(s.cost, s.billingCycle), 0)
    result.push({ month: label, amount: parseFloat(amount.toFixed(2)) })
  }

  return result
}

/** Get spending by category */
export function spendByCategory(
  subs: Subscription[]
): { name: string; value: number; color: string }[] {
  const map: Record<string, { value: number; color: string }> = {}

  subs
    .filter((s) => s.active)
    .forEach((s) => {
      const monthly = toMonthlyCost(s.cost, s.billingCycle)
      if (!map[s.category]) {
        map[s.category] = { value: 0, color: s.color }
      }
      map[s.category].value += monthly
    })

  return Object.entries(map).map(([name, { value, color }]) => ({
    name,
    value: parseFloat(value.toFixed(2)),
    color,
  }))
}

/** Get upcoming renewals within N days sorted by date */
export function upcomingRenewals(subs: Subscription[], days = 30): Subscription[] {
  return subs
    .filter((s) => s.active)
    .filter((s) => {
      const d = daysUntilRenewal(s.nextRenewal)
      return d >= 0 && d <= days
    })
    .sort((a, b) => daysUntilRenewal(a.nextRenewal) - daysUntilRenewal(b.nextRenewal))
}
