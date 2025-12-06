"use client"

import { useState } from "react"

export default function Leaderboard() {
  const [expandedRank, setExpandedRank] = useState<number | null>(null)

  const leaderboardData = [
    { rank: 1, name: "AkatsukiMaster", level: 52, xp: 15420, badge: "👑", wins: 234, streak: 12 },
    { rank: 2, name: "TokyoOtaku", level: 51, xp: 14890, badge: "🥈", wins: 198, streak: 8 },
    { rank: 3, name: "AnimeNinja", level: 50, xp: 14560, badge: "🥉", wins: 187, streak: 6 },
    { rank: 4, name: "Sagar", level: 45, xp: 12340, badge: "⭐", wins: 145, streak: 5 },
    { rank: 5, name: "MangaKing", level: 43, xp: 11890, badge: "🎖️", wins: 128, streak: 3 },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold">Global Leaderboard</h2>

      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4 border space-y-2">
        {leaderboardData.map((entry) => (
          <button
            key={entry.rank}
            onClick={() => setExpandedRank(expandedRank === entry.rank ? null : entry.rank)}
            className={`w-full p-3 rounded-lg border transition-all duration-300 text-left active:scale-95 ${
              entry.rank <= 3
                ? "bg-gradient-to-r from-primary/20 to-accent/20 border-primary/50"
                : "bg-white/5 border-white/10 hover:bg-primary/10"
            }`}
            aria-expanded={expandedRank === entry.rank}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold flex-shrink-0">
                {entry.badge}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-semibold truncate">
                  #{entry.rank} {entry.name}
                </p>
                <p className="text-xs text-muted-foreground">Lvl {entry.level}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs sm:text-sm font-bold text-accent">{entry.xp.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">XP</p>
              </div>
            </div>
            {expandedRank === entry.rank && (
              <div className="mt-3 pt-3 border-t border-white/10 animate-in fade-in slide-in-from-top-2 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="text-muted-foreground">Wins</p>
                    <p className="font-bold text-accent">{entry.wins}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Win Streak</p>
                    <p className="font-bold text-accent">{entry.streak} days</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Ready to challenge them?</p>
              </div>
            )}
          </button>
        ))}
      </div>

      <button className="w-full py-2 sm:py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 active:scale-95 text-sm sm:text-base">
        View Full Rankings
      </button>
    </div>
  )
}
