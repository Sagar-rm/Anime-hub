const JIKAN_API = "https://api.jikan.moe/v4"

export interface Anime {
  mal_id: number
  title: string
  images: {
    jpg: {
      image_url: string
      small_image_url: string
    }
  }
  airing: boolean
  episodes: number
  status: string
  score: number
  scored_by: number
  genres: Array<{ mal_id: number; type: string; name: string; url: string }>
  synopsis: string
  year: number
  season: string
  type: string
}

export async function searchAnime(query: string, limit = 10): Promise<Anime[]> {
  try {
    const response = await fetch(`${JIKAN_API}/anime?query=${encodeURIComponent(query)}&limit=${limit}`)
    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error searching anime:", error)
    return []
  }
}

export async function getTopAnime(filter = "airing", limit = 10, page = 1): Promise<Anime[]> {
  try {
    const response = await fetch(`${JIKAN_API}/top/anime?filter=${filter}&limit=${limit}&page=${page}`)
    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error fetching top anime:", error)
    return []
  }
}

export async function getAnimeDetails(malId: number) {
  try {
    const response = await fetch(`${JIKAN_API}/anime/${malId}/full`)
    const data = await response.json()
    return data.data
  } catch (error) {
    console.error("Error fetching anime details:", error)
    return null
  }
}

export async function getSeasonalAnime(year: number, season: string, limit = 10): Promise<Anime[]> {
  try {
    const response = await fetch(`${JIKAN_API}/seasons/${year}/${season}?limit=${limit}`)
    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error fetching seasonal anime:", error)
    return []
  }
}

export async function getAnimeCharacters(malId: number) {
  try {
    const response = await fetch(`${JIKAN_API}/anime/${malId}/characters?limit=6`)
    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error fetching characters:", error)
    return []
  }
}
