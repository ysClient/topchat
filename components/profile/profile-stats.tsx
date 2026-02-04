import { UserStats } from "@/lib/types/chat"
import { MessageCircle, Sparkles, Clock } from "lucide-react"

interface ProfileStatsProps {
  stats: UserStats
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-2xl">
      <StatItem
        icon={MessageCircle}
        value={stats.totalChats}
        label="총 대화"
      />
      <StatItem
        icon={Sparkles}
        value={stats.totalCharacters}
        label="만든 캐릭터"
        hasBorder
      />
      <StatItem
        icon={Clock}
        value={`${stats.totalHours}h`}
        label="이용 시간"
      />
    </div>
  )
}

interface StatItemProps {
  icon: React.ComponentType<{ className?: string }>
  value: string | number
  label: string
  hasBorder?: boolean
}

function StatItem({ icon: Icon, value, label, hasBorder }: StatItemProps) {
  return (
    <div className={`text-center ${hasBorder ? "border-x border-border/50" : ""}`}>
      <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
        <Icon className="h-5 w-5" />
        {value}
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
