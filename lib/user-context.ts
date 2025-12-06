export interface SavedAnime {
  mal_id: number
  title: string
  image: string
  status: "watching" | "completed" | "on_hold" | "dropped" | "plan_to_watch"
  score?: number
  episodes_watched?: number
  total_episodes?: number
  added_at: string
}

export interface UserProfile {
  username: string
  avatar: string
  bio: string
  level: number
  xp: number
  anime_watched: number
  episodes_watched: number
  total_score: number
  joined_date: string
}

export interface UserStats {
  anime_watched: number
  episodes_watched: number
  days_watched: number
  genres_watched: string[]
  favorite_studios: string[]
  average_score: number
  completion_rate: number
}

// Mock data functions (in real app, use database)
export const mockUserProfile: UserProfile = {
  username: "AnimeEnthusiast",
  avatar: "/anime-fan-avatar.png",
  bio: "Passionate about anime and manga. Always hunting for the next great series!",
  level: 15,
  xp: 3750,
  anime_watched: 127,
  episodes_watched: 2841,
  total_score: 1524,
  joined_date: "2022-01-15",
}

export const mockUserStats: UserStats = {
  anime_watched: 127,
  episodes_watched: 2841,
  days_watched: 118,
  genres_watched: ["Action", "Adventure", "Slice of Life", "Psychological", "Romance"],
  favorite_studios: ["A-1 Pictures", "Wit Studio", "MAPPA", "Ufotable"],
  average_score: 7.8,
  completion_rate: 0.68,
}
