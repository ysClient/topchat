"use client";

import * as React from "react";
import { Moon, Sun, Laptop, Plus } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Icons } from "@/components/icons";
import { BusinessInfoModal } from "@/components/business-info-modal";
import { usePathname } from "next/navigation";
import Link from "next/link";

// Simplified Nav Data
const mainNav = [
  { title: "홈", url: "/", icon: Icons.Home, activeIcon: Icons.HomeFilled },
  {
    title: "탐색",
    url: "/explore",
    icon: Icons.Explore,
    activeIcon: Icons.ExploreFilled,
  },
  { title: "캐릭터 만들기", url: "/create", icon: Plus, activeIcon: Plus },
];

const personalNav = [
  {
    title: "내 채팅",
    url: "/chats",
    icon: Icons.Chat,
    activeIcon: Icons.ChatFilled,
  },
  {
    title: "프로필",
    url: "/profile",
    icon: Icons.Users,
    activeIcon: Icons.UsersFilled,
  },
];

// Recent chats or subscriptions (Mock data)
const recentChats = [
  { id: "kang-tae-mu", name: "강태무", image: "1", lastMsg: "오랜만이군." },
  { id: "luciel", name: "루시엘", image: "2", lastMsg: "마력이..." },
  { id: "kim-do-yoon", name: "김도윤", image: "3", lastMsg: "집에 가?" },
];

// 스켈레톤 아이템 컴포넌트
function RecentChatSkeleton({ collapsed }: { collapsed: boolean }) {
  return (
    <SidebarMenuItem>
      <div className="flex items-center gap-3 px-2 h-14 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
        <Skeleton className="h-9 w-9 rounded-full flex-shrink-0 group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8" />
        {!collapsed && (
          <div className="flex flex-col gap-1.5 flex-1 overflow-hidden">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3 w-28" />
          </div>
        )}
      </div>
    </SidebarMenuItem>
  );
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { setTheme, theme } = useTheme();
  const { open } = useSidebar();
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-border" {...props}>
      <SidebarHeader className="mb-2 group-data-[collapsible=icon]:mb-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              asChild
              className="hover:bg-transparent active:bg-transparent"
            >
              <Link href="/">
                {open ? (
                  <img
                    className="w-28 mt-2"
                    src={"/logo.webp"}
                    alt="TopCoChat"
                  />
                ) : (
                  <div className="flex aspect-square size-10 items-center justify-center rounded-xl overflow-hidden border border-border/50 shadow-sm group-data-[collapsible=icon]:size-8">
                    <img
                      src="/topchat-logo.jpeg"
                      alt="Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="scrollbar-hover overflow-x-hidden px-2 group-data-[collapsible=icon]:px-0">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:items-center">
              {mainNav.map((item) => {
                const isActive = pathname === item.url;
                const Icon = isActive ? item.activeIcon : item.icon;
                return (
                  <SidebarMenuItem key={item.title} className="items-center">
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={`h-12 rounded-xl transition-all duration-200 ${isActive ? "font-bold" : "font-medium hover:bg-muted"} group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:mx-auto`}
                    >
                      <a
                        href={item.url}
                        className="flex items-center gap-4 px-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                      >
                        <Icon
                          className={`!h-6 !w-6 group-data-[collapsible=icon]:!h-5 group-data-[collapsible=icon]:!w-5 ${isActive ? "scale-105" : "scale-100"}`}
                        />
                        <span className="text-base group-data-[collapsible=icon]:hidden">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-4 mx-2 opacity-50 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:w-8" />

        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-muted-foreground/70 uppercase tracking-wider mb-2 group-data-[collapsible=icon]:hidden">
            라이브러리
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:items-center">
              {personalNav.map((item) => {
                const isActive = pathname === item.url;
                const Icon = isActive ? item.activeIcon : item.icon;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={`h-11 rounded-xl font-medium group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:mx-auto ${isActive ? "font-bold" : "hover:bg-muted"}`}
                    >
                      <a
                        href={item.url}
                        className="flex items-center gap-4 px-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                      >
                        <Icon
                          className={`!h-6 !w-6 group-data-[collapsible=icon]:!h-5 group-data-[collapsible=icon]:!w-5 ${isActive ? "scale-105" : "scale-100"}`}
                        />
                        <span className="text-base group-data-[collapsible=icon]:hidden">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-4 mx-2 opacity-50 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:w-8" />

        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-muted-foreground/70 uppercase tracking-wider mb-2 group-data-[collapsible=icon]:hidden">
            최근 대화
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:items-center">
              {/* 실제 채팅 데이터 */}
              {recentChats.map((chat) => (
                <SidebarMenuItem key={chat.id}>
                  <SidebarMenuButton
                    asChild
                    tooltip={chat.name}
                    className="h-14 rounded-xl hover:bg-muted group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:mx-auto"
                  >
                    <a
                      href={`/chat/${chat.id}`}
                      className="flex items-center gap-3 px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                    >
                      <div className="relative flex-shrink-0">
                        <Avatar className="h-9 w-9 rounded-full border border-border/50 group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8">
                          <AvatarImage src={`/avatars/${chat.image}.png`} />
                          <AvatarFallback className="text-[10px]">
                            {chat.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background group-data-[collapsible=icon]:h-2 group-data-[collapsible=icon]:w-2"></span>
                      </div>
                      <div className="flex flex-col overflow-hidden gap-0.5 group-data-[collapsible=icon]:hidden">
                        <span className="truncate text-sm font-semibold">
                          {chat.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {chat.lastMsg}
                        </span>
                      </div>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              {/* 스켈레톤 로딩 (API 로딩 시뮬레이션) */}
              <RecentChatSkeleton collapsed={!open} />
              <RecentChatSkeleton collapsed={!open} />
              <RecentChatSkeleton collapsed={!open} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2 group-data-[collapsible=icon]:p-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  tooltip="설정"
                  className="h-12 rounded-xl hover:bg-muted group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:mx-auto"
                >
                  <Icons.Settings className="!h-5 !w-5 ml-1 group-data-[collapsible=icon]:ml-0" />
                  <span className="text-base ml-2 group-data-[collapsible=icon]:hidden">
                    설정
                  </span>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-56 rounded-xl"
              >
                <DropdownMenuGroup>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger className="h-10 rounded-lg">
                      <Sun className="mr-2 h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                      <Moon className="absolute mr-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                      <span>테마</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent className="rounded-xl">
                        <DropdownMenuItem
                          onClick={() => setTheme("light")}
                          className="rounded-lg"
                        >
                          <Sun className="mr-2 h-4 w-4" />
                          <span>라이트</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setTheme("dark")}
                          className="rounded-lg"
                        >
                          <Moon className="mr-2 h-4 w-4" />
                          <span>다크</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => setTheme("system")}
                          className="rounded-lg"
                        >
                          <Laptop className="mr-2 h-4 w-4" />
                          <span>시스템</span>
                        </DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* 사업자 정보 - 사이드바 펼쳐진 상태에서만 표시 */}
        {open && (
          <div className="mt-3 px-3 pb-2 space-y-2">
            <SidebarSeparator className="opacity-50" />
            <div className="pt-2 text-[10px] text-muted-foreground leading-relaxed">
              <span>© TOPCOMEDIA Corp. All rights reserved.</span>
              
              <BusinessInfoModal>
                <button className="mt-1 hover:text-foreground transition-colors underline underline-offset-2 text-[#3ea6ff]">
                  사업자정보
                </button>
              </BusinessInfoModal>
            </div>
          </div>
        )}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
