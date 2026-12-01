import type { Word } from '@/typings'

export async function wordListFetcher(url: string): Promise<Word[]> {
  const response = await fetch(import.meta.env.BASE_URL + url.replace(/^\//, ''))
  if (!response.ok) throw new Error(`Could not load dictionary: ${response.status} ${url}`)
  const words: Word[] = await response.json()
  return words
}
