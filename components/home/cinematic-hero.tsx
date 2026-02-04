"use client"

import * as React from "react"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Play, Sparkles, ChevronDown, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { characters } from "@/lib/characters"

const featuredCharacter = characters[0] // 강태무

export function CinematicHero() {
  const [isLoaded, setIsLoaded] = React.useState(false)
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement>(null)

  // Mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  const backgroundX = useTransform(smoothMouseX, [-0.5, 0.5], ["-2%", "2%"])
  const backgroundY = useTransform(smoothMouseY, [-0.5, 0.5], ["-2%", "2%"])
  const floatX = useTransform(smoothMouseX, [-0.5, 0.5], ["-4%", "4%"])
  const floatY = useTransform(smoothMouseY, [-0.5, 0.5], ["-4%", "4%"])

  React.useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleMouseMove = React.useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }, [mouseX, mouseY])

  const featuredChars = [characters[0], characters[1], characters[5]]
  const current = featuredChars[currentIndex]

  // Auto rotate
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredChars.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [featuredChars.length])

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-[85vh] min-h-[600px] max-h-[900px] overflow-hidden bg-black"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0"
        style={{ x: backgroundX, y: backgroundY, scale: 1.1 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <img
              src="/banner.webp"
              alt=""
              className="w-full h-full object-cover"
            />
            {/* Color Overlay based on character */}
            <div className={cn(
              "absolute inset-0 transition-colors duration-1000",
              currentIndex === 0 && "bg-gradient-to-br from-blue-950/80 via-slate-900/70 to-black/90",
              currentIndex === 1 && "bg-gradient-to-br from-purple-950/80 via-indigo-900/70 to-black/90",
              currentIndex === 2 && "bg-gradient-to-br from-red-950/80 via-rose-900/70 to-black/90"
            )} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            initial={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              opacity: 0,
            }}
            animate={{
              y: [null, "-100%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

      {/* Main Content */}
      <div className="relative h-full container max-w-7xl mx-auto px-4 flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 z-10"
          >
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Badge
                className={cn(
                  "px-4 py-2 text-sm font-semibold border-0",
                  "bg-white/10 backdrop-blur-xl text-white",
                  "shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                )}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                이번 주 인기 캐릭터
              </Badge>
            </motion.div>

            {/* Title */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="space-y-3"
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
                  <span className="block">{current.name}</span>
                  <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-white/60 mt-2">
                    {current.title.replace(/\[.*?\]\s*/, "")}
                  </span>
                </h1>
              </motion.div>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-lg md:text-xl text-white/70 max-w-lg leading-relaxed"
              >
                {current.description}
              </motion.p>
            </AnimatePresence>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button
                size="lg"
                className={cn(
                  "h-14 px-8 text-lg font-bold rounded-full",
                  "bg-white text-black hover:bg-white/90",
                  "shadow-[0_0_40px_rgba(255,255,255,0.3)]",
                  "transition-all duration-300 hover:scale-105"
                )}
                asChild
              >
                <a href={`/chat/${current.id}`}>
                  <Play className="w-5 h-5 mr-2 fill-black" />
                  대화 시작하기
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className={cn(
                  "h-14 px-8 text-lg font-medium rounded-full",
                  "border-white/30 text-white bg-white/5",
                  "hover:bg-white/10 hover:border-white/50",
                  "backdrop-blur-xl"
                )}
                asChild
              >
                <a href={`/character/${current.id}`}>자세히 보기</a>
              </Button>
            </motion.div>

            {/* Character Selector */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-4 pt-8"
            >
              {featuredChars.map((char, idx) => (
                <button
                  key={char.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={cn(
                    "relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300",
                    idx === currentIndex
                      ? "border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                      : "border-white/30 opacity-50 hover:opacity-80"
                  )}
                >
                  <img
                    src={`/avatars/${char.avatar}.png`}
                    alt={char.name}
                    className="w-full h-full object-cover"
                  />
                  {idx === currentIndex && (
                    <motion.div
                      layoutId="selector-ring"
                      className="absolute inset-0 rounded-full border-2 border-white"
                    />
                  )}
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Character Visual */}
          <motion.div
            style={{ x: floatX, y: floatY }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Glow Effect */}
                <div className={cn(
                  "absolute inset-0 rounded-3xl blur-3xl opacity-50",
                  currentIndex === 0 && "bg-blue-500",
                  currentIndex === 1 && "bg-purple-500",
                  currentIndex === 2 && "bg-red-500"
                )} />

                {/* Character Card */}
                <div className="relative w-80 h-[480px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src="/thumbnail.webp"
                    alt={current.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Card Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                    <div className="flex gap-2">
                      {current.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-white/10 backdrop-blur-md rounded-full text-white/80"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-white/60 line-clamp-2">
                      {current.longDescription?.slice(0, 80)}...
                    </p>
                  </div>

                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-xs tracking-widest uppercase">스크롤</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
        <motion.div
          key={currentIndex}
          className="h-full bg-white/50"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
        />
      </div>
    </div>
  )
}
