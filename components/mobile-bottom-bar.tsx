"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Icons } from "@/components/icons"
import { Plus, Sparkles, MessageCirclePlus } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  {
    title: "홈",
    url: "/",
    icon: Icons.Home,
    activeIcon: Icons.HomeFilled
  },
  {
    title: "탐색",
    url: "/explore",
    icon: Icons.Explore,
    activeIcon: Icons.ExploreFilled
  },
  null, // FAB placeholder
  {
    title: "채팅",
    url: "/chats",
    icon: Icons.Chat,
    activeIcon: Icons.ChatFilled
  },
  {
    title: "프로필",
    url: "/profile",
    icon: Icons.Users,
    activeIcon: Icons.UsersFilled
  },
]

export function MobileBottomBar() {
  const pathname = usePathname()
  const router = useRouter()
  const [fabOpen, setFabOpen] = React.useState(false)

  const fabMenuItems = [
    {
      title: "새 채팅",
      icon: MessageCirclePlus,
      color: "bg-foreground/80",
      action: () => router.push("/chats")
    },
    {
      title: "캐릭터 만들기",
      icon: Sparkles,
      color: "bg-primary",
      action: () => router.push("/create")
    },
  ]

  return (
    <>
      {/* FAB Overlay */}
      <AnimatePresence>
        {fabOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setFabOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* FAB Menu Items */}
      <AnimatePresence>
        {fabOpen && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 md:hidden">
            {fabMenuItems.map((item, index) => (
              <motion.button
                key={item.title}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { delay: index * 0.05 }
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.8,
                  transition: { delay: (fabMenuItems.length - index - 1) * 0.05 }
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  item.action()
                  setFabOpen(false)
                }}
                className={cn(
                  "flex items-center gap-3 px-5 py-3 rounded-full",
                  "bg-card border border-border/50",
                  "shadow-xl"
                )}
              >
                <div className={cn("p-2 rounded-full", item.color)}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-foreground pr-2">{item.title}</span>
              </motion.button>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <nav
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50",
          "md:hidden",
          "bg-background/90 backdrop-blur-xl",
          "border-t border-border/50",
          "pb-[env(safe-area-inset-bottom)]"
        )}
      >
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            // FAB Center Button
            if (item === null) {
              return (
                <button
                  key="fab"
                  onClick={() => setFabOpen(!fabOpen)}
                  className={cn(
                    "relative -mt-5 w-14 h-14 rounded-full",
                    "bg-foreground",
                    "shadow-lg shadow-foreground/15",
                    "flex items-center justify-center",
                    "border-4 border-background",
                    "active:scale-95 transition-transform"
                  )}
                >
                  <motion.div
                    animate={{ rotate: fabOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Plus className="w-7 h-7 text-background" strokeWidth={2.5} />
                  </motion.div>
                </button>
              )
            }

            const isActive = pathname === item.url
            const Icon = isActive ? item.activeIcon : item.icon

            return (
              <a
                key={item.title}
                href={item.url}
                className={cn(
                  "flex flex-col items-center justify-center",
                  "w-16 h-full",
                  "active:opacity-70 transition-opacity"
                )}
              >
                <Icon
                  className={cn(
                    "w-6 h-6 transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "text-[10px] mt-1 transition-colors",
                    isActive ? "text-foreground font-semibold" : "text-muted-foreground"
                  )}
                >
                  {item.title}
                </span>
              </a>
            )
          })}
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-[calc(64px+env(safe-area-inset-bottom))] md:hidden" />
    </>
  )
}
