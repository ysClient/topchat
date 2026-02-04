"use client";

import * as React from "react";
import { Search, Mic, Upload, Bell, User, Menu } from "lucide-react";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "next-themes";
import Link from "next/link";

export function SiteHeader() {
  const { theme } = useTheme();
  return (
    <header className="sticky top-0 z-50 flex h-14 w-full items-center justify-between border-b bg-background px-4">
      <div className="flex items-center">
        <SidebarTrigger />
        <Link
          href="/"
          className="items-center gap-2 font-semibold ml-2 flex sm:hidden"
        >
          <img className="w-28" src={"/logo.webp"} alt="TopCoChat" />
        </Link>
      </div>

      <div className="flex max-w-xl flex-1 items-center gap-2 mx-4 hidden md:flex">
        <div className="flex flex-1 items-center rounded-full border bg-muted px-3 shadow-sm">
          <Input
            type="search"
            placeholder="검색..."
            className="border-0 !bg-muted shadow-none focus-visible:ring-0"
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
          >
            <Search className="h-4 w-4" />
            <span className="sr-only">검색</span>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="hidden sm:flex md:hidden"
        >
          <Search className="h-5 w-5 md:hidden" />
        </Button>
        {/* <Button variant="ghost" size="icon" title="캐릭터 만들기">
          <Upload className="h-5 w-5" />
          <span className="sr-only">캐릭터 만들기</span>
        </Button>
        <Button variant="ghost" size="icon" title="알림">
          <Bell className="h-5 w-5" />
          <span className="sr-only">알림</span>
        </Button> */}
        <Avatar className="h-8 w-8 border cursor-pointer">
          <AvatarImage src="/avatars/01.png" alt="@user" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
