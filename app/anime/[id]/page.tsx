"use client"

import { useEffect, useState } from "react"

export default function AnimeDetailPage({ params }: { params: { id: string } }) {
  const [anime, setAnime] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [inList, setInList] = useState(false)

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const response = await fetch(`https://api.jikan.moe/v4/anime/${params.id}/full`)
        const data = await response.json()
        setAnime(data.data)
      } catch (error) {
        console.error("Error fetching anime:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnime()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Anime not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: `url(${anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background"></div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 lg:px-8 -mt-32 relative z-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 mb-6">
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">{anime.title}</h1>
              <p className="text-muted-foreground mb-4">{anime.title_japanese}</p>

              {/* Info Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Score", value: `${anime.score}/10` },
                  { label: "Episodes", value: anime.episodes || "Unknown" },
                  { label: "Status", value: anime.status },
                  { label: "Year", value: anime.year },
                ].map((info) => (
                  <div key={info.label} className="bg-white/5 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground mb-1">{info.label}</p>
                    <p className="font-semibold">{info.value}</p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setInList(!inList)}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all active:scale-95 ${
                    inList
                      ? "bg-primary text-primary-foreground"
                      : "bg-white/10 border border-white/10 hover:bg-white/20"
                  }`}
                >
                  {inList ? "Remove from List" : "Add to List"}
                </button>
                <button className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-lg font-semibold hover:bg-white/20 transition-colors">
                  Rate
                </button>
              </div>

              {/* Synopsis */}
              <div>
                <h2 className="text-xl font-bold mb-4">Synopsis</h2>
                <p className="text-foreground leading-relaxed text-justify">{anime.synopsis}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Genres */}
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
              <h3 className="font-bold mb-4">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {anime.genres?.map((genre: any) => (
                  <span key={genre.mal_id} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Studios */}
            {anime.studios && anime.studios.length > 0 && (
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
                <h3 className="font-bold mb-4">Studios</h3>
                <div className="space-y-2">
                  {anime.studios.map((studio: any) => (
                    <p key={studio.mal_id} className="text-sm">
                      {studio.name}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
              <h3 className="font-bold mb-4">Stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scored By</span>
                  <span className="font-semibold">{anime.scored_by?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ranked</span>
                  <span className="font-semibold">#{anime.rank}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
