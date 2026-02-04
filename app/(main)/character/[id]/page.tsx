import { CharacterProfile } from "@/components/character-profile"
import { characters } from "@/lib/characters"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function CharacterPage({ params }: PageProps) {
  const { id } = await params
  const character = characters.find((c) => c.id === id)

  if (!character) {
    notFound()
  }

  return (
    <div className="container mx-auto py-6">
      <CharacterProfile character={character} />
    </div>
  )
}
