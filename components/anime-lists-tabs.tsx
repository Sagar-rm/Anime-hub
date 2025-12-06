"use client"

import { useState } from "react"

export default function AnimeListsTabs() {
  const [activeTab, setActiveTab] = useState("watching")
  const [selectedAnime, setSelectedAnime] = useState<number | null>(null)
  const [likedAnimes, setLikedAnimes] = useState<Set<number>>(new Set())

  const tabs = [
    { id: "watching", label: "Watching", count: 12 },
    { id: "completed", label: "Completed", count: 89 },
    { id: "planToWatch", label: "Plan to Watch", count: 42 },
    { id: "dropped", label: "Dropped", count: 5 },
    { id: "favorites", label: "Favorites", count: 28 },
  ]

  const animeCards = [
    { title: "Jujutsu Kaisen", episodes: "23/23", rating: 4.6, tags: ["Dark", "Action", "Supernatural"] },
    { title: "Demon Slayer", episodes: "12/12", rating: 4.7, tags: ["Action", "Adventure", "Demons"] },
    { title: "Solo Leveling", episodes: "12/12", rating: 4.5, tags: ["Action", "Fantasy", "Thriller"] },
    { title: "Frieren", episodes: "28/28", rating: 4.8, tags: ["Fantasy", "Adventure", "Drama"] },
    { title: "Wind Breaker", episodes: "13/13", rating: 4.4, tags: ["School", "Action", "Drama"] },
    { title: "Blue Lock", episodes: "24/24", rating: 4.3, tags: ["Sports", "School", "Psychological"] },
  ]

  const toggleLike = (idx: number) => {
    const newLiked = new Set(likedAnimes)
    if (newLiked.has(idx)) {
      newLiked.delete(idx)
    } else {
      newLiked.add(idx)
    }
    setLikedAnimes(newLiked)
  }

  return (
    <div className="space-y-4">
      {/* Tabs - Mobile scrollable, Desktop horizontal */}
      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-1 flex gap-1 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium text-xs sm:text-sm whitespace-nowrap transition-all duration-300 active:scale-95 ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/50"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-pressed={activeTab === tab.id}
          >
            {tab.label}
            <span className="ml-1 sm:ml-2 text-xs opacity-60">({tab.count})</span>
          </button>
        ))}
      </div>

      {/* Anime Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {animeCards.map((anime, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedAnime(selectedAnime === idx ? null : idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setSelectedAnime(selectedAnime === idx ? null : idx)
              }
            }}
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-4 border hover:border-primary/50 transition-all duration-300 group text-left active:scale-95 cursor-pointer"
            aria-pressed={selectedAnime === idx}
          >
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold group-hover:text-accent transition-colors truncate">{anime.title}</h3>
                  <p className="text-xs text-muted-foreground">{anime.episodes}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLike(idx)
                  }}
                  className="text-sm flex-shrink-0 transition-transform active:scale-125"
                  aria-label={`${likedAnimes.has(idx) ? "Unlike" : "Like"} ${anime.title}`}
                >
                  {likedAnimes.has(idx) ? "❤️" : "🤍"}
                </button>

                <div className="text-sm font-semibold text-yellow-400 flex-shrink-0">{anime.rating}⭐</div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {anime.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="px-2 py-1 rounded-full bg-primary/20 border border-primary/30 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Personal Note - Show on selection */}
              {selectedAnime === idx && (
                <p className="text-xs text-muted-foreground italic p-2 rounded bg-white/5 animate-in fade-in">
                  "Amazing story and character development!"
                </p>
              )}

              {/* Action Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                }}
                className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 text-sm font-medium active:bg-primary/30 active:scale-95"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
