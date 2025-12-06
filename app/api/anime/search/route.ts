import { searchAnime } from "@/lib/anime-api"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q") || ""
  const limit = Number.parseInt(searchParams.get("limit") || "10")

  if (!query) {
    return Response.json({ error: "Query required" }, { status: 400 })
  }

  const anime = await searchAnime(query, limit)
  return Response.json({ data: anime })
}
