"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import type { Anime } from "@/lib/anime-api"

export default function BrowsePage() {
  const [anime, setAnime] = useState<Anime[]>([])
  const [filter, setFilter] = useState("airing")
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnime = async () => {
      setLoading(true)
      try {
        const response = await fetch(`/api/anime/top?filter=${filter}&limit=20&page=${page}`)
        const data = await response.json()
        setAnime(data.data)
      } catch (error) {
        console.error("Error fetching anime:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnime()
  }, [filter, page])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
            Browse Anime
          </h1>
          <p className="text-muted-foreground">Discover and explore top anime series</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["airing", "upcoming", "bypopularity"].map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f)
                setPage(1)
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/5 border border-white/10 hover:bg-white/10"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-white/10 rounded-lg h-60 mb-2"></div>
                <div className="bg-white/10 rounded h-4 w-3/4"></div>
              </div>
            ))}
          </div>
        )}

        {/* Anime Grid */}
        {!loading && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {anime.map((item) => (
                <Link
                  key={item.mal_id}
                  href={`/anime/${item.mal_id}`}
                  className="group rounded-lg overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 hover:border-primary/50 transition-all hover:scale-105"
                >
                  <div className="relative overflow-hidden h-60">
                    <img
                      src={item.images.jpg.image_url || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <div className="text-sm font-semibold text-white">{item.score}/10</div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{item.year}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-50 hover:bg-white/10 transition-colors"
              >
                Previous
              </button>
              <span className="text-muted-foreground">Page {page}</span>
              <button
                onClick={() => setPage(page + 1)}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
