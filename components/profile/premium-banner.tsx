import { Crown, ChevronRight } from "lucide-react"

export function PremiumBanner() {
  return (
    <div className="p-4 rounded-2xl bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border border-yellow-500/20 cursor-pointer hover:border-yellow-500/40 transition-colors">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
          <Crown className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">프리미엄으로 업그레이드</h3>
          <p className="text-xs text-muted-foreground">무제한 대화 & 모든 캐릭터 이용</p>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </div>
    </div>
  )
}
