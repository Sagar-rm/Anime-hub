"use client"

import { useState } from "react"

export default function Recommendations() {
  const [likedAnime, setLikedAnime] = useState<Set<number>>(new Set())
  const [addedToList, setAddedToList] = useState<Set<number>>(new Set())

  const recommendations = [
    {
      title: "Bleach Thousand Year Blood War",
      category: "Because you watched Jujutsu Kaisen",
      rating: "8.9",
      image: "/anime-bleach-action-supernatural.jpg",
      genres: ["Action", "Supernatural", "Dark"],
    },
    {
      title: "Chainsaw Man",
      category: "Trending This Week",
      rating: "8.8",
      image: "/anime-chainsaw-man-dark-action.jpg",
      genres: ["Action", "Dark", "Supernatural"],
    },
    {
      title: "Vinland Saga",
      category: "Top Rated",
      rating: "9.1",
      image: "/anime-vinland-saga-historical-drama.jpg",
      genres: ["Historical", "Drama", "Adventure"],
    },
    {
      title: "Wind Breaker",
      category: "Hidden Gems",
      rating: "8.6",
      image: "/anime-wind-breaker-school-action.jpg",
      genres: ["School", "Action", "Drama"],
    },
  ]

  const toggleLike = (idx: number) => {
    const newLiked = new Set(likedAnime)
    if (newLiked.has(idx)) {
      newLiked.delete(idx)
    } else {
      newLiked.add(idx)
    }
    setLikedAnime(newLiked)
  }

  const toggleAddToList = (idx: number) => {
    const newAdded = new Set(addedToList)
    if (newAdded.has(idx)) {
      newAdded.delete(idx)
    } else {
      newAdded.add(idx)
    }
    setAddedToList(newAdded)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold">Recommended For You</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {recommendations.map((anime, idx) => (
          <div
            key={idx}
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl overflow-hidden border hover:border-primary/50 transition-all duration-300 group flex flex-col"
          >
            <div className="relative overflow-hidden flex-shrink-0">
              <img
                src={anime.image || "/placeholder.svg"}
                alt={anime.title}
                className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 px-2 sm:px-3 py-1 rounded-full bg-black/50 text-xs font-semibold">
                {anime.rating}⭐
              </div>
              <button
                onClick={() => toggleLike(idx)}
                className="absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-accent/50 transition-colors active:scale-90"
                aria-label={`${likedAnime.has(idx) ? "Unlike" : "Like"} ${anime.title}`}
              >
                <span className={`text-lg transition-all ${likedAnime.has(idx) ? "scale-125" : ""}`}>
                  {likedAnime.has(idx) ? "❤️" : "🤍"}
                </span>
              </button>
            </div>

            <div className="p-3 sm:p-4 space-y-3 flex-1 flex flex-col">
              <div>
                <h3 className="font-bold line-clamp-2 group-hover:text-accent transition-colors text-sm sm:text-base">
                  {anime.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{anime.category}</p>
              </div>

              <div className="flex flex-wrap gap-2 flex-1">
                {anime.genres.slice(0, 2).map((genre, gIdx) => (
                  <span
                    key={gIdx}
                    className="px-2 py-1 rounded-full bg-accent/20 border border-accent/30 text-xs font-medium"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <button
                onClick={() => toggleAddToList(idx)}
                className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm active:scale-95 ${
                  addedToList.has(idx)
                    ? "bg-accent/20 border border-accent/50 text-accent"
                    : "bg-gradient-to-r from-primary to-accent text-foreground hover:shadow-lg hover:shadow-primary/50"
                }`}
              >
                {addedToList.has(idx) ? "✓ Added to List" : "Add to List"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
