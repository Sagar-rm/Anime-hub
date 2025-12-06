"use client"

import { useState } from "react"

interface Achievement {
  id: number
  name: string
  description: string
  icon: string
  unlocked: boolean
  progress: number
  maxProgress: number
  unlockedDate?: string
}

const initialAchievements: Achievement[] = [
  {
    id: 1,
    name: "First Steps",
    description: "Add your first anime to the list",
    icon: "🎬",
    unlocked: true,
    progress: 1,
    maxProgress: 1,
    unlockedDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Binge Watcher",
    description: "Watch 100 episodes in a week",
    icon: "⏰",
    unlocked: true,
    progress: 100,
    maxProgress: 100,
    unlockedDate: "2023-06-20",
  },
  {
    id: 3,
    name: "Critic's Choice",
    description: "Rate 50 anime",
    icon: "⭐",
    unlocked: false,
    progress: 32,
    maxProgress: 50,
  },
  {
    id: 4,
    name: "Social Butterfly",
    description: "Make 10 posts in the community",
    icon: "🦋",
    unlocked: false,
    progress: 7,
    maxProgress: 10,
  },
  {
    id: 5,
    name: "Genre Master",
    description: "Watch anime from all genres",
    icon: "🎨",
    unlocked: false,
    progress: 12,
    maxProgress: 20,
  },
  {
    id: 6,
    name: "Marathon Runner",
    description: "Complete 50 anime",
    icon: "🏃",
    unlocked: false,
    progress: 28,
    maxProgress: 50,
  },
  {
    id: 7,
    name: "Night Owl",
    description: "Watch anime for 100 days straight",
    icon: "🌙",
    unlocked: false,
    progress: 45,
    maxProgress: 100,
  },
  {
    id: 8,
    name: "Legendary Otaku",
    description: "Reach Level 50",
    icon: "👑",
    unlocked: false,
    progress: 15,
    maxProgress: 50,
  },
]

export default function AchievementsPage() {
  const [achievements] = useState<Achievement[]>(initialAchievements)
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
            Achievements
          </h1>
          <p className="text-muted-foreground">
            {unlockedCount} of {achievements.length} unlocked
          </p>
        </div>

        {/* Achievement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
            <div className="text-3xl font-bold text-primary mb-2">{unlockedCount}</div>
            <div className="text-muted-foreground">Achievements Unlocked</div>
          </div>
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
            <div className="text-3xl font-bold text-accent mb-2">{achievements.length - unlockedCount}</div>
            <div className="text-muted-foreground">Remaining</div>
          </div>
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
            <div className="text-3xl font-bold text-secondary mb-2">
              {((unlockedCount / achievements.length) * 100).toFixed(0)}%
            </div>
            <div className="text-muted-foreground">Completion</div>
          </div>
        </div>

        {/* Unlocked Achievements */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Unlocked Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements
              .filter((a) => a.unlocked)
              .map((achievement) => (
                <div
                  key={achievement.id}
                  className="backdrop-blur-md bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/50 rounded-lg p-6 text-center hover:border-primary transition-all"
                >
                  <div className="text-5xl mb-3">{achievement.icon}</div>
                  <h3 className="font-bold text-lg mb-1">{achievement.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                  <div className="text-xs text-primary font-semibold">Unlocked {achievement.unlockedDate}</div>
                </div>
              ))}
          </div>
        </div>

        {/* Locked Achievements */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Locked Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements
              .filter((a) => !a.unlocked)
              .map((achievement) => (
                <div
                  key={achievement.id}
                  className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 text-center opacity-60 hover:opacity-80 transition-opacity"
                >
                  <div className="text-5xl mb-3 grayscale">{achievement.icon}</div>
                  <h3 className="font-bold text-lg mb-1">{achievement.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                  <div className="mb-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      {achievement.progress}/{achievement.maxProgress}
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full"
                        style={{
                          width: `${(achievement.progress / achievement.maxProgress) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-muted-foreground">
                    {Math.round((achievement.progress / achievement.maxProgress) * 100)}% Complete
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
