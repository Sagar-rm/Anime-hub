"use client"

import type React from "react"

import { useState } from "react"
import { type UserProfile, mockUserProfile } from "@/lib/user-context"

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState(profile)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setProfile(formData)
    setEditing(false)
  }

  const xpForNextLevel = (profile.level + 1) * 250
  const xpProgress = (profile.xp / xpForNextLevel) * 100

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-4 lg:p-8">
        {/* Profile Header */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 lg:p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-6">
            <img
              src={profile.avatar || "/placeholder.svg"}
              alt={profile.username}
              className="w-24 h-24 lg:w-32 lg:h-32 rounded-full border-4 border-primary"
            />
            <div className="flex-1">
              <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                {profile.username}
              </h1>
              <p className="text-muted-foreground mb-4">{profile.bio}</p>

              {/* Level and XP */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Level {profile.level}</span>
                  <span className="text-sm text-muted-foreground">
                    {profile.xp} / {xpForNextLevel} XP
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500"
                    style={{ width: `${xpProgress}%` }}
                  ></div>
                </div>
              </div>

              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors active:scale-95"
                >
                  Edit Profile
                </button>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Bio</label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full bg-white/10 border border-white/20 rounded-lg p-2 text-white"
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Anime Watched", value: profile.anime_watched },
              { label: "Episodes", value: profile.episodes_watched },
              { label: "Total Score", value: profile.total_score },
              { label: "Member Since", value: new Date(profile.joined_date).getFullYear() },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Joined Date */}
        <div className="text-center text-muted-foreground">
          Member since {new Date(profile.joined_date).toLocaleDateString()}
        </div>
      </div>
    </div>
  )
}
