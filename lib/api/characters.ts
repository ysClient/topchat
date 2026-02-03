import { characters, Character } from "@/lib/characters"

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface RankingFilter {
  period: 'realtime' | 'weekly' | 'monthly';
  category?: string;
}

export const getRanking = async (filter: RankingFilter = { period: 'realtime' }): Promise<Character[]> => {
  await delay(500); // Simulate network latency

  // Clone to avoid mutation
  let sorted = [...characters];

  // Logic simulation based on period
  // In a real app, this would be a DB query
  switch (filter.period) {
    case 'weekly':
      // Random shuffle for demo purposes to show difference
      sorted.sort((a, b) => b.name.length - a.name.length); 
      break;
    case 'monthly':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'realtime':
    default:
      sorted.sort((a, b) => b.views - a.views);
      break;
  }

  return sorted;
}

export const searchCharacters = async (query: string): Promise<Character[]> => {
  await delay(300);
  if (!query) return [];
  
  const lowerQuery = query.toLowerCase();
  return characters.filter(c => 
    c.name.toLowerCase().includes(lowerQuery) || 
    c.title.toLowerCase().includes(lowerQuery) ||
    c.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
}

export const getRecommendedTags = () => [
  "설렘주의", "집착광공", "후회남", "능력녀", "혐관", "힐링", "오피스"
];

export const getCharactersByTag = async (tag: string): Promise<Character[]> => {
    await delay(300);
    return characters.filter(c => c.tags.includes(tag) || c.description.includes(tag));
}
