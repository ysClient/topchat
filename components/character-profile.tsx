import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Character } from "@/lib/characters"
import { MessageCircle, Star, Share2, MoreHorizontal } from "lucide-react"
import Link from "next/link"

interface CharacterProfileProps {
  character: Character
}

export function CharacterProfile({ character }: CharacterProfileProps) {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto pb-10">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Character Image */}
        <div className="w-full md:w-1/3 aspect-[3/4] bg-muted rounded-xl overflow-hidden relative border border-border shadow-sm flex-shrink-0">
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            이미지 준비중
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4 flex-1 w-full">
          <div>
            <div className="flex items-center gap-2 text-primary font-medium text-sm mb-1">
              TOPCHAT Original
            </div>
            <h1 className="text-3xl font-bold">{character.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mt-1">
              <span>{character.name}</span>
              <span>•</span>
              <span>대화 {character.views.toLocaleString()}회</span>
            </div>
          </div>

          <p className="text-lg leading-relaxed text-muted-foreground">
            {character.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {character.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="px-3 py-1">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-auto pt-4">
            <Link href={`/chat/${character.id}`} className="flex-1 md:flex-none">
              <Button size="lg" className="w-full md:w-auto text-base px-8">
                <MessageCircle className="mr-2 h-5 w-5" />
                대화 시작하기
              </Button>
            </Link>
            <Button variant="outline" size="icon" className="h-11 w-11">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="h-11 w-11">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Grid Layout for Details & Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Main Content: About */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <section>
            <h2 className="text-xl font-bold mb-4">캐릭터 소개</h2>
            <Card>
              <CardContent className="pt-6">
                <p className="whitespace-pre-wrap leading-relaxed">
                  {character.longDescription}
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-xl font-bold">리뷰 ({character.reviews.length})</h2>
               <Button variant="ghost" className="text-muted-foreground">더보기</Button>
            </div>
            
            <div className="flex flex-col gap-4">
              {character.reviews.length > 0 ? (
                character.reviews.map((review) => (
                  <Card key={review.id} className="border-none shadow-none bg-muted/30">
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
                              className={`h-3 w-3 ${i < review.rating ? "fill-current" : "text-muted-foreground/30"}`} 
                            />
                          ))}
                        </div>
                        <p className="text-sm mt-1">{review.content}</p>
                      </div>
                    </CardHeader>
                  </Card>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground bg-muted/30 rounded-xl">
                  아직 작성된 리뷰가 없습니다. 첫 번째 리뷰를 남겨보세요!
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar: Recommended / Stats or Ads */}
        <div className="flex flex-col gap-6">
             <Card>
                <CardHeader>
                    <CardTitle className="text-base">정보</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">장르</span>
                        <span className="font-medium">{character.title.match(/\[(.*?)\]/)?.[1] || "기타"}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">마지막 업데이트</span>
                        <span className="font-medium">{character.time}</span>
                    </div>
                </CardContent>
             </Card>
        </div>

      </div>
    </div>
  )
}
