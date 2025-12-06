import { getTopAnime } from "@/lib/anime-api"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const filter = searchParams.get("filter") || "airing"
  const limit = Number.parseInt(searchParams.get("limit") || "10")
  const page = Number.parseInt(searchParams.get("page") || "1")

  const anime = await getTopAnime(filter, limit, page)
  return Response.json({ data: anime })
}
