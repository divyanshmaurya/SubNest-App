'use client'

import { useSubscriptionContext } from '@/context/SubscriptionContext'
import SpendingBarChart from '@/components/analytics/SpendingBarChart'
import CategoryPieChart from '@/components/analytics/CategoryPieChart'
import YearlyTrendLine from '@/components/analytics/YearlyTrendLine'
import {
  formatCurrency,
  monthlySpendForecast,
  monthlySpendHistory,
  spendByCategory,
  toMonthlyCost,
  totalMonthly,
  totalYearly,
} from '@/lib/utils'
import { CATEGORY_COLORS, CATEGORY_LABELS, Category } from '@/lib/types'
import { TrendingUp } from 'lucide-react'

export default function AnalyticsPage() {
  const { subscriptions, hydrated } = useSubscriptionContext()

  if (!hydrated) {
    return <div className="flex items-center justify-center h-64 text-[#8b7ab8]">Loading...</div>
  }

  const monthly = totalMonthly(subscriptions)
  const yearly = totalYearly(subscriptions)
  const historyData = monthlySpendHistory(subscriptions, 6)
  const forecastData = monthlySpendForecast(subscriptions, 12)

  // Build category data with proper colors
  const rawCategoryData = spendByCategory(subscriptions)
  const categoryData = rawCategoryData.map((d) => ({
    ...d,
    color: CATEGORY_COLORS[d.name as Category] ?? d.color,
    displayName: CATEGORY_LABELS[d.name as Category] ?? d.name,
  }))

  // Top subscriptions by cost
  const topSubs = [...subscriptions]
    .filter((s) => s.active)
    .sort((a, b) => toMonthlyCost(b.cost, b.billingCycle) - toMonthlyCost(a.cost, a.billingCycle))
    .slice(0, 5)

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-[#8b7ab8] text-sm mt-1">Insights into your subscription spending</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-4">
          <p className="text-[#8b7ab8] text-xs mb-1">Monthly Total</p>
          <p className="text-white text-xl font-bold">{formatCurrency(monthly)}</p>
        </div>
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-4">
          <p className="text-[#8b7ab8] text-xs mb-1">Yearly Total</p>
          <p className="text-white text-xl font-bold">{formatCurrency(yearly)}</p>
        </div>
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-4 col-span-2 md:col-span-1">
          <p className="text-[#8b7ab8] text-xs mb-1">Daily Cost</p>
          <p className="text-white text-xl font-bold">{formatCurrency(monthly / 30)}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Monthly Spending (Last 6 Months)</h2>
          <SpendingBarChart data={historyData} />
        </div>
        <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Spending by Category</h2>
          <CategoryPieChart data={categoryData} />
        </div>
      </div>

      {/* 12-month forecast */}
      <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-violet-400" />
          <h2 className="text-white font-semibold">12-Month Forecast</h2>
        </div>
        <YearlyTrendLine data={forecastData} />
      </div>

      {/* Top subscriptions */}
      <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
        <h2 className="text-white font-semibold mb-4">Top Subscriptions by Cost</h2>
        <div className="space-y-3">
          {topSubs.length === 0 ? (
            <p className="text-[#8b7ab8] text-sm">No active subscriptions</p>
          ) : (
            topSubs.map((sub, i) => {
              const monthlyEq = toMonthlyCost(sub.cost, sub.billingCycle)
              const pct = monthly > 0 ? (monthlyEq / monthly) * 100 : 0
              return (
                <div key={sub.id} className="flex items-center gap-3">
                  <span className="text-[#4c3a7a] text-sm w-4">{i + 1}</span>
                  <span className="text-xl">{sub.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm font-medium truncate">{sub.name}</span>
                      <span className="text-[#c4b5fd] text-sm ml-2">{formatCurrency(monthlyEq)}/mo</span>
                    </div>
                    <div className="w-full bg-[#2d1f5e] rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: sub.color }}
                      />
                    </div>
                  </div>
                  <span className="text-[#8b7ab8] text-xs w-10 text-right">{pct.toFixed(0)}%</span>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
