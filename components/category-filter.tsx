import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface CategoryFilterProps {
  categories: string[]
  activeCategory?: string
  onSelect?: (category: string) => void
  className?: string
}

export function CategoryFilter({ 
  categories, 
  activeCategory = "전체", 
  onSelect,
  className 
}: CategoryFilterProps) {
  // Add "All" to the beginning
  const allCategories = ["전체", ...categories];

  return (
    <div className={cn("w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60", className)}>
      <div className="w-full max-w-[1400px] mx-auto relative px-10 py-3">
        <Carousel
          opts={{
            align: "start",
            dragFree: true,
            containScroll: "trimSnaps",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2">
            {allCategories.map((category) => (
              <CarouselItem key={category} className="pl-2 basis-auto">
                <Button
                  variant={activeCategory === category ? "secondary" : "ghost"}
                  size="sm"
                  className={cn(
                    "rounded-full px-4 text-sm font-medium transition-all",
                    activeCategory === category 
                      ? "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80" 
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                    "border border-transparent",
                    activeCategory === category && "border-border/50"
                  )}
                  onClick={() => onSelect?.(category)}
                >
                  {category.startsWith("#") ? category : category === "전체" ? "전체" : `#${category}`}
                </Button>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 h-8 w-8 -translate-x-1/2 border-none bg-background/80 hover:bg-background shadow-sm text-muted-foreground" />
          <CarouselNext className="right-0 h-8 w-8 translate-x-1/2 border-none bg-background/80 hover:bg-background shadow-sm text-muted-foreground" />
        </Carousel>
      </div>
    </div>
  )
}
