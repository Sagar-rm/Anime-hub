"use client"

import { useState } from "react"

interface Reaction {
  emoji: string
  count: number
}

interface Activity {
  user: string
  action: string
  anime: string
  avatar: string
  time: string
  reactions: Record<string, number>
}

export default function CommunityFeed() {
  const [reactions, setReactions] = useState<Record<number, Record<string, number>>>({})
  const [userReactions, setUserReactions] = useState<Record<number, string | null>>({})
  const [showMore, setShowMore] = useState(false)

  const activities: Activity[] = [
    {
      user: "Sagar",
      action: "completed",
      anime: "Jujutsu Kaisen",
      avatar: "⭐",
      time: "2 hours ago",
      reactions: { "👍": 12, "❤️": 45, "🔥": 23 },
    },
    {
      user: "Arjun",
      action: "rated",
      anime: "Demon Slayer",
      rating: "9",
      avatar: "⚡",
      time: "4 hours ago",
      reactions: { "👍": 8, "❤️": 32, "😂": 5 },
    },
    {
      user: "Riya",
      action: "started",
      anime: "One Piece",
      avatar: "🌊",
      time: "6 hours ago",
      reactions: { "👍": 15, "❤️": 28, "🔥": 18 },
    },
    {
      user: "Priya",
      action: "dropped",
      anime: "Classroom Crisis",
      avatar: "📚",
      time: "8 hours ago",
      reactions: { "👍": 3, "😂": 7 },
    },
  ]

  const handleReaction = (activityIdx: number, emoji: string) => {
    const currentReaction = userReactions[activityIdx]
    const newReactions = { ...reactions[activityIdx] } || { ...activities[activityIdx].reactions }

    if (currentReaction === emoji) {
      newReactions[emoji] = Math.max(0, newReactions[emoji] - 1)
      setUserReactions({ ...userReactions, [activityIdx]: null })
    } else {
      if (currentReaction) {
        newReactions[currentReaction] = Math.max(0, newReactions[currentReaction] - 1)
      }
      newReactions[emoji] = (newReactions[emoji] || 0) + 1
      setUserReactions({ ...userReactions, [activityIdx]: emoji })
    }

    setReactions({ ...reactions, [activityIdx]: newReactions })
  }

  const displayedActivities = showMore ? activities : activities.slice(0, 3)

  return (
    <div className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold">Community Activity</h2>

      <div className="space-y-3">
        {displayedActivities.map((activity, idx) => {
          const currentReactions = reactions[idx] || activity.reactions
          return (
            <div
              key={idx}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-4 border hover:border-primary/50 transition-all duration-300"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg flex-shrink-0">
                    {activity.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm">
                      <span className="font-bold text-accent">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">
                        {activity.action === "completed" && "completed"}
                        {activity.action === "rated" && `rated 9⭐`}
                        {activity.action === "started" && "started watching"}
                        {activity.action === "dropped" && "dropped"}
                      </span>{" "}
                      <span className="text-accent font-semibold">{activity.anime}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>

                {/* Reactions */}
                <div className="flex flex-wrap gap-2 ml-13">
                  {Object.entries(currentReactions).map(([emoji, count]) => (
                    <button
                      key={emoji}
                      onClick={() => handleReaction(idx, emoji)}
                      className={`px-3 py-1 rounded-full border transition-all duration-300 text-xs font-medium flex items-center gap-1 active:scale-95 ${
                        userReactions[idx] === emoji
                          ? "bg-primary/30 border-primary/50"
                          : "bg-white/5 border-white/10 hover:bg-primary/20 hover:border-primary/50"
                      }`}
                      aria-pressed={userReactions[idx] === emoji}
                    >
                      {emoji} <span className="text-muted-foreground">{count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {!showMore && activities.length > 3 && (
        <button
          onClick={() => setShowMore(true)}
          className="w-full py-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-all active:scale-95 text-sm font-medium"
        >
          Show More Activities
        </button>
      )}

      {showMore && (
        <button
          onClick={() => setShowMore(false)}
          className="w-full py-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-all active:scale-95 text-sm font-medium"
        >
          Show Less
        </button>
      )}
    </div>
  )
}
