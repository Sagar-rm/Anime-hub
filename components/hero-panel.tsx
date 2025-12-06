"use client"

import { useState } from "react"

export default function HeroPanel() {
  const [userLevel, setUserLevel] = useState(45)
  const [userXP, setUserXP] = useState(7850)
  const [xpNeeded] = useState(10000)
  const [showDetails, setShowDetails] = useState(false)

  const gainXP = (amount: number) => {
    const newXP = userXP + amount
    if (newXP >= xpNeeded) {
      setUserLevel(userLevel + 1)
      setUserXP(newXP - xpNeeded)
    } else {
      setUserXP(newXP)
    }
  }

  const xpPercentage = (userXP / xpNeeded) * 100

  return (
    <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 overflow-hidden relative border animate-glow">
      {/* Background glow effect */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-20" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10">
        {/* Header - Mobile optimized */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">Welcome back, Sagar 👋</h1>
            <p className="text-muted-foreground mt-1 sm:mt-2 text-sm sm:text-base">Continue your anime journey today</p>
          </div>
          <div className="animate-float flex-shrink-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl sm:text-3xl hover:scale-110 transition-transform duration-300 cursor-pointer">
              ⭐
            </div>
          </div>
        </div>

        {/* XP Bar - Enhanced */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <div className="text-xs sm:text-sm font-semibold">Level {userLevel}</div>
              <div className="text-xs text-muted-foreground">
                {userXP.toLocaleString()} / {xpNeeded.toLocaleString()} XP
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                {Math.round(xpPercentage)}%
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 animate-pulse-glow"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>

        {/* Badges - Mobile optimized with wrapping */}
        <div className="flex flex-wrap gap-2 mt-4 sm:mt-6">
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/20 border border-primary/50 text-xs font-semibold flex items-center gap-2 hover:bg-primary/30 transition-colors cursor-pointer">
            ⚔️ <span className="hidden sm:inline">S-Class Otaku</span>
            <span className="sm:hidden">S-Class</span>
          </div>
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/20 border border-accent/50 text-xs font-semibold flex items-center gap-2 hover:bg-accent/30 transition-colors cursor-pointer">
            🎖️ <span className="hidden sm:inline">50+ Anime Master</span>
            <span className="sm:hidden">50+ Master</span>
          </div>
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-secondary/20 border border-secondary/50 text-xs font-semibold flex items-center gap-2 hover:bg-secondary/30 transition-colors cursor-pointer">
            🔥 <span className="hidden sm:inline">Binge Watcher</span>
            <span className="sm:hidden">Binger</span>
          </div>
        </div>

        {/* Details Toggle Button */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="mt-4 sm:mt-6 w-full sm:w-auto px-4 py-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-all duration-300 text-sm font-medium active:scale-95"
        >
          {showDetails ? "Hide Details ▲" : "Show Details ▼"}
        </button>

        {/* Collapsible Details Section */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-in fade-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-muted-foreground">Anime Completed</p>
                <p className="text-lg sm:text-xl font-bold mt-1">127</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-muted-foreground">Currently Watching</p>
                <p className="text-lg sm:text-xl font-bold mt-1">12</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                onClick={() => gainXP(100)}
                className="px-3 py-2 rounded-lg bg-accent/20 border border-accent/50 hover:bg-accent/30 transition-all active:scale-95 text-xs font-medium"
              >
                +100 XP
              </button>
              <button
                onClick={() => gainXP(500)}
                className="px-3 py-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-all active:scale-95 text-xs font-medium"
              >
                +500 XP
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
