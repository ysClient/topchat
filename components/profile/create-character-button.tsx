import { Plus } from "lucide-react"

export function CreateCharacterButton() {
  return (
    <button className="w-full p-4 rounded-2xl border-2 border-dashed border-border/50 hover:border-border hover:bg-muted/30 transition-colors group">
      <div className="flex flex-col items-center gap-2 py-4">
        <div className="h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-muted/70 transition-colors">
          <Plus className="h-6 w-6 text-foreground/70" />
        </div>
        <div className="text-center">
          <p className="font-semibold text-foreground">새 캐릭터 만들기</p>
          <p className="text-xs text-muted-foreground">나만의 특별한 캐릭터를 만들어보세요</p>
        </div>
      </div>
    </button>
  )
}
