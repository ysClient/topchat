"use client"

import * as React from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-12 px-4">
      <div className="container max-w-7xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden bg-muted/50 border border-border/50 p-8 md:p-12">
          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">나만의 캐릭터 만들기</h3>
              <p className="text-muted-foreground">
                상상 속 캐릭터를 직접 만들어 대화해보세요
              </p>
            </div>
            <Button size="lg" className="rounded-full px-6" asChild>
              <Link href="/create">
                <Plus className="w-5 h-5 mr-2" />
                캐릭터 만들기
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
