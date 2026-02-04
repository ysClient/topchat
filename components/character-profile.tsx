"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Character } from "@/lib/characters"
import { MessageCircle, Star, Share2, Heart, Eye, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface CharacterProfileProps {
  character: Character
}

export function CharacterProfile({ character }: CharacterProfileProps) {
  const genre = character.title.match(/\[(.*?)\]/)?.[1] || "기타"

  return (
    <div className="min-h-screen -mt-6 -mx-4 md:-mx-6">
      {/* Hero Section with Background Image */}
      <section className="relative">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 h-[500px] md:h-[600px] overflow-hidden">
          {character.backgroundImage ? (
            <>
              <Image
                src={character.backgroundImage}
                alt=""
                fill
                className="object-cover object-center"
                priority
              />
              {/* Multi-layer gradient for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
              <div className="absolute inset-0 bg-background/30" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-muted to-background" />
          )}
        </div>

        {/* Content */}
        <div className="relative pt-8 md:pt-16 pb-8 px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-start">
              {/* Character Thumbnail Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-[280px] lg:w-[320px] flex-shrink-0"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-muted">
                  {character.thumbnailImage ? (
                    <Image
                      src={character.thumbnailImage}
                      alt={character.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-muted-foreground/10 flex items-center justify-center">
                          <span className="text-4xl font-bold">{character.name[0]}</span>
                        </div>
                        <span className="text-sm">이미지 준비중</span>
                      </div>
                    </div>
                  )}
                  {/* Subtle shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>

              {/* Character Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex-1 flex flex-col gap-4 pt-4 md:pt-8"
              >
                {/* Badge & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-0">
                      {genre}
                    </Badge>
                    <Badge variant="outline" className="border-white/20 text-white/80">
                      TOPCHAT Original
                    </Badge>
                  </div>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
                    {character.name}
                  </h1>
                  <p className="text-lg md:text-xl text-white/80 mt-2 drop-shadow">
                    {character.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-white/70">
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    <span>{character.views.toLocaleString()}회</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{character.time}</span>
                  </div>
                  {character.reviews.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span>
                        {(character.reviews.reduce((acc, r) => acc + r.rating, 0) / character.reviews.length).toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {character.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-white/10 hover:bg-white/20 text-white border-0 backdrop-blur-sm"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex items-center gap-3 mt-4">
                  <Link href={`/chat/${character.id}`} className="flex-1 md:flex-none">
                    <Button
                      size="lg"
                      className={cn(
                        "w-full md:w-auto text-base px-8 h-12",
                        "bg-primary hover:bg-primary/90",
                        "shadow-lg shadow-primary/25"
                      )}
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      대화 시작하기
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-12 w-12 bg-white/10 border-white/20 hover:bg-white/20 text-white"
                  >
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-12 w-12 bg-white/10 border-white/20 hover:bg-white/20 text-white"
                  >
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative bg-background px-4 md:px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Starter Message Preview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-xl font-bold mb-4">첫 메시지 미리보기</h2>
                <Card className="bg-muted/30 border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      <Avatar className="w-10 h-10 border-2 border-primary/20">
                        <AvatarImage src={character.thumbnailImage || `/avatars/${character.avatar}.png`} />
                        <AvatarFallback>{character.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="font-semibold text-sm mb-1">{character.name}</div>
                        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed text-sm">
                          {character.starterMessage}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* About */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="text-xl font-bold mb-4">캐릭터 소개</h2>
                <Card className="bg-muted/30 border-border/50">
                  <CardContent className="pt-6">
                    <p className="whitespace-pre-wrap leading-relaxed text-muted-foreground">
                      {character.longDescription}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Reviews */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">
                    리뷰 <span className="text-muted-foreground font-normal">({character.reviews.length})</span>
                  </h2>
                  {character.reviews.length > 0 && (
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      더보기
                    </Button>
                  )}
                </div>

                <div className="flex flex-col gap-4">
                  {character.reviews.length > 0 ? (
                    character.reviews.map((review) => (
                      <Card key={review.id} className="bg-muted/30 border-border/50">
                        <CardHeader className="flex flex-row items-start gap-4 p-4">
                          <Avatar className="h-10 w-10 border">
                            <AvatarImage src={`/avatars/${review.avatar}.png`} />
                            <AvatarFallback>{review.author[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col gap-1 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-sm">{review.author}</span>
                              <span className="text-xs text-muted-foreground">{review.date}</span>
                            </div>
                            <div className="flex text-yellow-500">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    "h-3.5 w-3.5",
                                    i < review.rating ? "fill-current" : "text-muted-foreground/30"
                                  )}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{review.content}</p>
                          </div>
                        </CardHeader>
                      </Card>
                    ))
                  ) : (
                    <Card className="bg-muted/30 border-border/50">
                      <CardContent className="py-12 text-center text-muted-foreground">
                        아직 작성된 리뷰가 없습니다.
                        <br />
                        첫 번째 리뷰를 남겨보세요!
                      </CardContent>
                    </Card>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="bg-muted/30 border-border/50 sticky top-24">
                  <CardHeader>
                    <CardTitle className="text-base">정보</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">장르</span>
                      <span className="font-medium">{genre}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">대화 횟수</span>
                      <span className="font-medium">{character.views.toLocaleString()}회</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">마지막 업데이트</span>
                      <span className="font-medium">{character.time}</span>
                    </div>
                    {character.reviews.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">평점</span>
                        <span className="font-medium flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                          {(character.reviews.reduce((acc, r) => acc + r.rating, 0) / character.reviews.length).toFixed(1)}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Fixed CTA */}
      <div className="fixed bottom-[calc(64px+env(safe-area-inset-bottom))] md:hidden left-0 right-0 p-4 bg-background/80 backdrop-blur-xl border-t border-border/50 z-40">
        <Link href={`/chat/${character.id}`} className="block">
          <Button
            size="lg"
            className="w-full text-base h-12 bg-primary hover:bg-primary/90 shadow-lg"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            대화 시작하기
          </Button>
        </Link>
      </div>
    </div>
  )
}
