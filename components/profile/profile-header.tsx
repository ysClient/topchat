import { User } from "@/lib/types/chat";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Settings, Crown } from "lucide-react";

interface ProfileHeaderProps {
  user: User;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="relative">
      {/* Background */}
      <div className="h-28 md:h-32 lg:h-36 bg-linear-to-br from-muted/40 via-muted/20 to-background" />
      <div className="container mx-auto">
        {/* Profile info */}
        <div className="px-4 md:px-6 -mt-10 md:-mt-12">
          <div className="flex items-end gap-3 md:gap-4 mb-3 md:mb-4">
            <Avatar className="h-20 w-20 md:h-24 md:w-24 lg:h-28 lg:w-28 border-4 border-background shadow-lg">
              <AvatarImage src={`/avatars/${user.avatar}.png`} />
              <AvatarFallback className="text-xl md:text-2xl lg:text-3xl font-bold bg-muted text-foreground">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 pb-2">
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl lg:text-2xl font-bold">
                  {user.name}
                </h1>
                {user.isPremium && (
                  <Crown className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground/70" />
                )}
              </div>
              <p className="text-xs md:text-sm text-muted-foreground">
                {user.email}
              </p>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full mb-2 h-9 w-9 md:h-10 md:w-10"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
