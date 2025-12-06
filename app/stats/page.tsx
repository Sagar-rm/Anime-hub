"use client"

import { useState } from "react"
import { type UserStats, mockUserStats } from "@/lib/user-context"

export default function StatsPage() {
  const [stats, setStats] = useState<UserStats>(mockUserStats)

  const topGenres = stats.genres_watched.slice(0, 5)
  const topStudios = stats.favorite_studios.slice(0, 5)

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
            Your Statistics
          </h1>
          <p className="text-muted-foreground">Detailed analytics of your anime journey</p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Anime Watched", value: stats.anime_watched },
            { label: "Episodes", value: stats.episodes_watched },
            { label: "Days Watched", value: stats.days_watched },
            { label: "Avg Score", value: stats.average_score.toFixed(1) },
          ].map((stat) => (
            <div
              key={stat.label}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-4 hover:border-primary/50 transition-all"
            >
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Genres */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Top Genres</h2>
            <div className="space-y-4">
              {topGenres.map((genre, i) => (
                <div key={genre}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{genre}</span>
                    <span className="text-primary">{20 - i * 3}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-full rounded-full"
                      style={{ width: `${20 - i * 3}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Studios */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Favorite Studios</h2>
            <div className="space-y-4">
              {topStudios.map((studio, i) => (
                <div key={studio}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{studio}</span>
                    <span className="text-accent">{25 - i * 4}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent to-primary h-full rounded-full"
                      style={{ width: `${25 - i * 4}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Completion Stats */}
        <div className="mt-8 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Completion Rate</h2>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="url(#grad)"
                  strokeWidth="8"
                  strokeDasharray={`${Math.PI * 100 * stats.completion_rate} ${Math.PI * 100}`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-primary)" />
                    <stop offset="100%" stopColor="var(--color-accent)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold">{(stats.completion_rate * 100).toFixed(0)}%</span>
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-4">
                You have completed {(stats.completion_rate * 100).toFixed(1)}% of the anime you've started watching.
              </p>
              <p className="text-sm text-muted-foreground">
                Keep watching to increase your completion rate and unlock more achievements!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
