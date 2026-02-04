"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import { MessageCircle, Sparkles, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"

const banners = [
  {
    id: 1,
    title: "차가운 재벌 3세의\n숨겨진 이면",
    subtitle: "당신의 전 약혼자, 강태무",
    description: "3년 만에 재회한 그가 당신을 바라보는 눈빛이 심상치 않다. 비즈니스 파트너가 된 전 약혼자와의 아슬아슬한 로맨스.",
    image: "/banner.webp",
    tag: "독점 공개",
    color: "from-slate-900 via-slate-800 to-slate-900",
    accent: "text-blue-400",
    characterId: "kang-tae-mu",
  },
  {
    id: 2,
    title: "제국 최연소 마탑주의\n위험한 계약",
    subtitle: "마탑주 루시엘",
    description: "당신의 희귀한 마력을 탐내는 천재 마법사. 연구라는 명목하에 시작된 동거, 과연 안전할까?",
    image: "/banner.webp",
    tag: "인기 급상승",
    color: "from-indigo-950 via-purple-950 to-slate-950",
    accent: "text-purple-400",
    characterId: "luciel",
  },
  {
    id: 3,
    title: "폭군 황제가\n집착하는 이유",
    subtitle: "피의 황제 카일",
    description: "적국의 공주인 당신을 볼모로 잡았지만, 감옥 대신 침소 옆방을 내어주는데... 그의 진짜 목적은 무엇일까.",
    image: "/banner.webp", 
    tag: "NEW",
    color: "from-red-950 via-rose-950 to-slate-950",
    accent: "text-red-400",
    characterId: "kyle",
  },
]

export function HeroBanner() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <div className="w-full bg-background pb-6 group/banner">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
            align: "start",
            loop: true,
        }}
      >
        <CarouselContent>
          {banners.map((banner) => (
            <CarouselItem key={banner.id}>
              <div className="px-4 md:px-6 lg:px-8">
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${banner.color} shadow-2xl`}>
                  
                  {/* Background Decoration */}
                  <div className="absolute inset-0 opacity-20 bg-[url('/file.svg')] bg-cover mix-blend-overlay"></div>
                  <div className="absolute -top-12 -right-12 md:-top-24 md:-right-24 h-48 w-48 md:h-64 md:w-64 lg:h-80 lg:w-80 rounded-full bg-white/5 blur-3xl animate-pulse"></div>
                  <div className="absolute -bottom-12 -left-12 md:-bottom-24 md:-left-24 h-48 w-48 md:h-64 md:w-64 lg:h-80 lg:w-80 rounded-full bg-black/20 blur-3xl"></div>

                  <div className="relative flex flex-col md:flex-row items-center justify-between p-6 md:p-12 lg:p-16 gap-6 md:gap-12 min-h-75 md:min-h-100 lg:min-h-112.5">
                    
                    {/* Text Content */}
                    <div className="flex-1 space-y-6 text-center md:text-left z-10 max-w-2xl">
                        <div className="space-y-4">
                            <Badge variant="outline" className={`w-fit mx-auto md:mx-0 border-white/20 text-white/90 bg-white/10 backdrop-blur-md px-3 py-1 md:px-4 md:py-1.5 text-[11px] md:text-xs tracking-wider uppercase font-semibold ${banner.accent}`}>
                                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                                {banner.tag}
                            </Badge>
                            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] whitespace-pre-line drop-shadow-2xl">
                                {banner.title}
                            </h2>
                            <p className={`text-xl md:text-2xl font-bold tracking-tight opacity-90 ${banner.accent}`}>
                                {banner.subtitle}
                            </p>
                        </div>
                        
                        <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-lg mx-auto md:mx-0 font-medium">
                            {banner.description}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start pt-4">
                             <Button size="lg" className="h-11 md:h-12 lg:h-14 px-6 md:px-8 bg-white text-black hover:bg-white/90 font-bold border-0 shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:scale-105 active:scale-95 text-sm md:text-base rounded-full">
                                <MessageCircle className="mr-2 h-4 w-4 md:h-5 md:w-5 fill-black" />
                                지금 대화하기
                             </Button>
                             <Button size="lg" variant="outline" className="bg-transparent h-11 md:h-12 lg:h-14 px-6 md:px-8 border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm rounded-full text-sm md:text-base font-medium transition-all hover:border-white/50">
                                자세히 보기
                             </Button>
                        </div>
                    </div>

                    {/* Image Area */}
                    <div className="relative flex-shrink-0 w-full md:w-auto flex justify-center md:justify-end mt-4 md:mt-0">
                       <div className="relative h-64 w-64 md:h-80 md:w-80 lg:h-96 lg:w-96 rounded-full border-4 md:border-[6px] border-white/10 bg-linear-to-b from-white/5 to-transparent overflow-hidden shadow-2xl shadow-black/50 group-hover/banner:scale-[1.02] transition-transform duration-700 ease-out">
                          {/* Placeholder for character cut-out */}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                             <img 
                                src={banner.image} 
                                alt={banner.subtitle}
                                className="h-full w-full object-cover opacity-90 scale-110"
                             />
                          </div>
                          
                          {/* Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent skew-x-12 opacity-0 group-hover/banner:opacity-100 transition-opacity duration-1000"></div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation buttons - Styled distinctively from Filter arrows */}
        <div className="hidden md:flex opacity-0 group-hover/banner:opacity-100 transition-opacity duration-300">
            <CarouselPrevious
                className="left-6 md:left-10 h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 border-none bg-black/30 text-white hover:bg-black/50 hover:text-white backdrop-blur-md shadow-lg transition-all hover:scale-110"
                variant="ghost"
            >
                <ArrowLeft className="h-5 w-5 md:h-6 md:w-6" />
            </CarouselPrevious>
            <CarouselNext
                className="right-6 md:right-10 h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 border-none bg-black/30 text-white hover:bg-black/50 hover:text-white backdrop-blur-md shadow-lg transition-all hover:scale-110"
                variant="ghost"
            >
                <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
            </CarouselNext>
        </div>
      </Carousel>
    </div>
  )
}
