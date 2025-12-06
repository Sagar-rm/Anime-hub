"use client"

import { useState } from "react"

export default function ProgressTracker() {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null)
  const [selectedStat, setSelectedStat] = useState<number | null>(null)

  const stats = [
    {
      label: "Total Animes",
      value: "127",
      icon: "🎬",
      subtext: "+5 this month",
      details: "Across all genres",
      breakdown: { lastMonth: 122, lastYear: 98 },
    },
    {
      label: "Episodes Watched",
      value: "3,847",
      icon: "📺",
      subtext: "+342 this week",
      details: "That's dedication!",
      breakdown: { lastMonth: 1234, lastYear: 5234 },
    },
    {
      label: "Hours Watched",
      value: "1,293",
      icon: "⏱️",
      subtext: "+87 this week",
      details: "About 54 days total",
      breakdown: { lastMonth: 234, lastYear: 892 },
    },
    {
      label: "Current Level",
      value: "45",
      icon: "⭐",
      subtext: "S-Class Otaku",
      details: "Keep climbing!",
      breakdown: { xpToNext: 2150, totalXp: 7850 },
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, idx) => (
        <button
          key={idx}
          onClick={() => setSelectedStat(selectedStat === idx ? null : idx)}
          onMouseEnter={() => setHoveredStat(idx)}
          onMouseLeave={() => setHoveredStat(null)}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 border hover:border-primary/50 transition-all duration-300 hover:scale-105 group cursor-pointer text-left active:scale-95 sm:active:scale-105"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="text-xs sm:text-sm text-muted-foreground font-medium">{stat.label}</div>
              <div className="text-2xl sm:text-3xl font-bold mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1 sm:mt-2 group-hover:text-accent transition-colors">
                {stat.subtext}
              </div>
              {hoveredStat === idx && <p className="text-xs text-accent mt-2 animate-in fade-in">{stat.details}</p>}

              {selectedStat === idx && (
                <div className="mt-3 pt-3 border-t border-white/10 space-y-2 animate-in fade-in text-xs">
                  <p className="text-muted-foreground">Breakdown:</p>
                  <p className="text-foreground">Last Month: {stat.breakdown.lastMonth || stat.breakdown.xpToNext}</p>
                  <p className="text-foreground">Last Year: {stat.breakdown.lastYear || stat.breakdown.totalXp}</p>
                </div>
              )}
            </div>
            <div className="text-2xl sm:text-3xl flex-shrink-0">{stat.icon}</div>
          </div>
        </button>
      ))}
    </div>
  )
}
