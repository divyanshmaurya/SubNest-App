'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface Props {
  data: { month: string; amount: number }[]
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-lg px-3 py-2 text-sm">
        <p className="text-[#c4b5fd] mb-0.5">{label}</p>
        <p className="text-white font-semibold">${payload[0].value.toFixed(2)}</p>
      </div>
    )
  }
  return null
}

export default function SpendingBarChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2d1f5e" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#8b7ab8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#8b7ab8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(124,58,237,0.08)' }} />
        <Bar dataKey="amount" fill="#7c3aed" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
