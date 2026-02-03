import { User } from "@/lib/types/chat"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Settings, Crown } from "lucide-react"

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="relative">
      {/* Background */}
      <div className="h-32 bg-gradient-to-br from-primary/20 via-primary/10 to-background" />

      {/* Profile info */}
      <div className="px-4 -mt-12">
        <div className="flex items-end gap-4 mb-4">
          <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
            <AvatarImage src={`/avatars/${user.avatar}.png`} />
            <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
              {user.name[0]}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 pb-2">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold">{user.name}</h1>
              {user.isPremium && (
                <Crown className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>

          <Button variant="outline" size="icon" className="rounded-full mb-2">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
