"use client"

import { useState } from "react"
import type { SavedAnime } from "@/lib/user-context"

const initialSaved: SavedAnime[] = [
  {
    mal_id: 1,
    title: "Cowboy Bebop",
    image: "/cowboy-bebop-anime.jpg",
    status: "completed",
    score: 9,
    episodes_watched: 26,
    total_episodes: 26,
    added_at: "2023-01-15",
  },
  {
    mal_id: 2,
    title: "Attack on Titan",
    image: "/colossal-titan-battle.png",
    status: "watching",
    episodes_watched: 15,
    total_episodes: 25,
    added_at: "2023-06-20",
  },
]

export default function SavedPage() {
  const [saved, setSaved] = useState<SavedAnime[]>(initialSaved)
  const [filter, setFilter] = useState<SavedAnime["status"] | "all">("all")

  const filtered = filter === "all" ? saved : saved.filter((a) => a.status === filter)

  const removeAnime = (malId: number) => {
    setSaved(saved.filter((a) => a.mal_id !== malId))
  }

  const updateStatus = (malId: number, newStatus: SavedAnime["status"]) => {
    setSaved(saved.map((a) => (a.mal_id === malId ? { ...a, status: newStatus } : a)))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
            My Anime List
          </h1>
          <p className="text-muted-foreground">Track and manage your anime collection</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto">
          {["all", "watching", "completed", "on_hold", "dropped", "plan_to_watch"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as SavedAnime["status"] | "all")}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                filter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/5 border border-white/10 hover:bg-white/10"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1).replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Anime List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length > 0 ? (
            filtered.map((anime) => (
              <div
                key={anime.mal_id}
                className="group backdrop-blur-md bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:border-primary/50 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={anime.image || "/placeholder.svg"}
                    alt={anime.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                    {anime.score ? `${anime.score}/10` : "Not rated"}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg line-clamp-2 mb-2">{anime.title}</h3>
                  <div className="mb-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      {anime.episodes_watched}/{anime.total_episodes} Episodes
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full"
                        style={{
                          width: `${(anime.episodes_watched! / anime.total_episodes!) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <select
                    value={anime.status}
                    onChange={(e) => updateStatus(anime.mal_id, e.target.value as SavedAnime["status"])}
                    className="w-full bg-white/10 border border-white/10 rounded-lg p-2 text-sm mb-2"
                  >
                    <option value="watching">Watching</option>
                    <option value="completed">Completed</option>
                    <option value="on_hold">On Hold</option>
                    <option value="dropped">Dropped</option>
                    <option value="plan_to_watch">Plan to Watch</option>
                  </select>
                  <button
                    onClick={() => removeAnime(anime.mal_id)}
                    className="w-full bg-destructive/10 border border-destructive/20 text-destructive rounded-lg py-2 hover:bg-destructive/20 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No anime in this category yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
