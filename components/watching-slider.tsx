"use client"

import type React from "react"

import { useState } from "react"

export default function WatchingSlider() {
  const [activeSlide, setActiveSlide] = useState(0)

  const watchingAnime = [
    {
      title: "Jujutsu Kaisen S2",
      image: "/anime-jujutsu-kaisen-dark-action.jpg",
      episode: 18,
      totalEpisodes: 23,
      status: "Watching",
      rating: "9.2",
    },
    {
      title: "Demon Slayer S3",
      image: "/anime-demon-slayer-action.jpg",
      episode: 5,
      totalEpisodes: 12,
      status: "Watching",
      rating: "9.1",
    },
    {
      title: "Solo Leveling",
      image: "/anime-solo-leveling-fantasy.jpg",
      episode: 12,
      totalEpisodes: 12,
      status: "Completed",
      rating: "9.0",
    },
    {
      title: "Frieren",
      image: "/anime-frieren-fantasy-adventure.jpg",
      episode: 28,
      totalEpisodes: 28,
      status: "Completed",
      rating: "9.3",
    },
  ]

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + watchingAnime.length) % watchingAnime.length)
  }

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % watchingAnime.length)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") handlePrev()
    if (e.key === "ArrowRight") handleNext()
  }

  return (
    <div className="space-y-4" onKeyDown={handleKeyDown} role="region" aria-label="Watching slider">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl sm:text-2xl font-bold truncate">Currently Watching</h2>
        <div className="flex gap-1 sm:gap-2 flex-shrink-0">
          <button
            onClick={handlePrev}
            className="p-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-colors active:scale-95"
            aria-label="Previous"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            className="p-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-colors active:scale-95"
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>

      {/* Mobile: Single large card view */}
      <div className="block lg:hidden">
        <div className="backdrop-blur-md bg-white/5 border border-primary/50 rounded-xl overflow-hidden">
          <div className="relative">
            <img
              src={watchingAnime[activeSlide].image || "/placeholder.svg"}
              alt={watchingAnime[activeSlide].title}
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="absolute top-2 right-2 px-3 py-1 rounded-full bg-black/50 text-xs font-semibold">
              {watchingAnime[activeSlide].rating}⭐
            </div>
            {/* Slide indicators */}
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
              {watchingAnime.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeSlide ? "bg-accent w-6" : "bg-white/30 w-2"
                  }`}
                  aria-label={`Go to ${watchingAnime[idx].title}`}
                  aria-current={idx === activeSlide}
                />
              ))}
            </div>
          </div>

          <div className="p-4 space-y-3">
            <h3 className="font-bold text-lg">{watchingAnime[activeSlide].title}</h3>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  Ep {watchingAnime[activeSlide].episode}/{watchingAnime[activeSlide].totalEpisodes}
                </span>
                <span>
                  {Math.round((watchingAnime[activeSlide].episode / watchingAnime[activeSlide].totalEpisodes) * 100)}%
                </span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                  style={{
                    width: `${(watchingAnime[activeSlide].episode / watchingAnime[activeSlide].totalEpisodes) * 100}%`,
                  }}
                />
              </div>
            </div>

            <button className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 active:scale-95">
              {watchingAnime[activeSlide].status === "Completed" ? "Rewatch" : "Resume Watching"}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: Grid layout */}
<div className="hidden lg:block overflow-x-auto pb-4 scrollbar-hide">
  <div className="grid grid-cols-4 gap-4 min-w-full">
    {watchingAnime.map((anime, idx) => (
      <div
        key={idx}
        onClick={() => setActiveSlide(idx)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            setActiveSlide(idx)
          }
        }}
        className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 active:scale-95 ${
          activeSlide === idx
            ? "border-primary ring-2 ring-primary/50"
            : "border-white/10 opacity-60 hover:opacity-100"
        }`}
        aria-pressed={activeSlide === idx}
      >
        <div className="relative">
          <img src={anime.image || "/placeholder.svg"} alt={anime.title} className="w-full h-48 object-cover" />
          <div className="absolute top-2 right-2 px-3 py-1 rounded-full bg-black/50 text-xs font-semibold">
            {anime.rating}⭐
          </div>
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-bold line-clamp-2 text-sm">{anime.title}</h3>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                Ep {anime.episode}/{anime.totalEpisodes}
              </span>
              <span>{Math.round((anime.episode / anime.totalEpisodes) * 100)}%</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent"
                style={{ width: `${(anime.episode / anime.totalEpisodes) * 100}%` }}
              />
            </div>
          </div>

          {/* Inner button is now valid */}
          <button className="w-full py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 text-sm active:scale-95">
            {anime.status === "Completed" ? "Rewatch" : "Resume"}
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

    </div>
  )
}
