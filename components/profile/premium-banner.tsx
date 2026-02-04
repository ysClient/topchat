import { Crown, ChevronRight } from "lucide-react"

export function PremiumBanner() {
  return (
    <div className="p-4 rounded-2xl bg-muted/50 border border-border cursor-pointer hover:border-border/70 transition-colors">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-foreground/10 flex items-center justify-center">
          <Crown className="h-6 w-6 text-foreground/70" />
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
