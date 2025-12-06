import { getSeasonalAnime } from "@/lib/anime-api"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const year = Number.parseInt(searchParams.get("year") || new Date().getFullYear().toString())
  const season = searchParams.get("season") || "fall"
  const limit = Number.parseInt(searchParams.get("limit") || "10")

  const anime = await getSeasonalAnime(year, season, limit)
  return Response.json({ data: anime })
}
