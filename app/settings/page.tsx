"use client"

import { useState } from "react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    communityNotifications: true,
    darkMode: true,
    language: "en",
    privacy: "friends",
  })

  const handleToggle = (key: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
            Settings
          </h1>
          <p className="text-muted-foreground">Customize your AnimeHub experience</p>
        </div>

        {/* Notification Settings */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-6">Notifications</h2>
          <div className="space-y-4">
            {[
              { id: "emailNotifications", label: "Email Notifications", desc: "Receive updates via email" },
              {
                id: "communityNotifications",
                label: "Community Notifications",
                desc: "Get notified about community activities",
              },
            ].map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg"
              >
                <div>
                  <h3 className="font-semibold">{setting.label}</h3>
                  <p className="text-sm text-muted-foreground">{setting.desc}</p>
                </div>
                <button
                  onClick={() => handleToggle(setting.id)}
                  className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                    settings[setting.id as keyof typeof settings] ? "bg-primary" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      settings[setting.id as keyof typeof settings] ? "translate-x-9" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-6">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block font-semibold mb-2">Language</label>
              <select
                value={settings.language}
                onChange={(e) => handleChange("language", e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-lg p-2"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="ja">日本語</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">Privacy Setting</label>
              <select
                value={settings.privacy}
                onChange={(e) => handleChange("privacy", e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-lg p-2"
              >
                <option value="public">Public</option>
                <option value="friends">Friends Only</option>
                <option value="private">Private</option>
              </select>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Account</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 transition-colors">
              Change Password
            </button>
            <button className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 transition-colors">
              Two-Factor Authentication
            </button>
            <button className="w-full px-4 py-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg hover:bg-destructive/20 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
