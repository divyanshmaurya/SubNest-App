'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { CATEGORY_LABELS, Category } from '@/lib/types'

interface DataItem {
  name: string
  value: number
  color: string
}

interface Props {
  data: DataItem[]
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number; payload: DataItem }[] }) => {
  if (active && payload && payload.length) {
    const item = payload[0]
    return (
      <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-lg px-3 py-2 text-sm">
        <p className="text-[#c4b5fd] mb-0.5">
          {CATEGORY_LABELS[item.name as Category] ?? item.name}
        </p>
        <p className="text-white font-semibold">${item.value.toFixed(2)}/mo</p>
      </div>
    )
  }
  return null
}

export default function CategoryPieChart({ data }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[220px] text-[#8b7ab8] text-sm">
        No data yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value) => (
            <span className="text-[#c4b5fd] text-xs">
              {CATEGORY_LABELS[value as Category] ?? value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
