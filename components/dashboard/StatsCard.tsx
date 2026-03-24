import { LucideIcon } from 'lucide-react'

interface Props {
  label: string
  value: string
  sub?: string
  icon: LucideIcon
  iconColor?: string
  iconBg?: string
}

export default function StatsCard({ label, value, sub, icon: Icon, iconColor = 'text-violet-400', iconBg = 'bg-violet-600/10' }: Props) {
  return (
    <div className="bg-[#1a1035] border border-[#2d1f5e] rounded-xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[#8b7ab8] text-sm mb-1">{label}</p>
          <p className="text-white text-2xl font-bold">{value}</p>
          {sub && <p className="text-[#8b7ab8] text-xs mt-1">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>
    </div>
  )
}
