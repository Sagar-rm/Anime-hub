"use client"

import { useState } from "react"
import Link from "next/link"

interface SidebarProps {
  onClose?: () => void
}

export default function Sidebar({ onClose }: SidebarProps) {
  const [activeItem, setActiveItem] = useState("dashboard")

  const menuItems = [
    { icon: "🏠", label: "Dashboard", id: "dashboard", href: "/" },
    { icon: "🎬", label: "Browse Anime", id: "browse", href: "/browse" },
    { icon: "📋", label: "My Anime List", id: "saved", href: "/saved" },
    { icon: "🧑‍🤝‍🧑", label: "Community", id: "community", href: "/community" },
    { icon: "⭐", label: "Achievements", id: "achievements", href: "/achievements" },
    { icon: "📈", label: "Stats", id: "stats", href: "/stats" },
    { icon: "👤", label: "Profile", id: "profile", href: "/profile" },
    { icon: "⚙️", label: "Settings", id: "settings", href: "/settings" },
  ]

  const handleMenuClick = (id: string) => {
    setActiveItem(id)
    onClose?.()
  }

  return (
    <div className="w-full lg:w-64 h-screen backdrop-blur-md bg-white/5 border border-white/10 border-r flex flex-col overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <button
          onClick={() => handleMenuClick("dashboard")}
          className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold active:scale-90">
            A
          </div>
          <div className="text-left">
            <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              AnimeHub
            </div>
            <div className="text-xs text-muted-foreground">v1.0</div>
          </div>
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => handleMenuClick(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 active:scale-95 ${
              activeItem === item.id
                ? "bg-gradient-to-r from-primary/30 to-accent/30 border border-primary/50 text-accent"
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}
            aria-pressed={activeItem === item.id}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Footer Profile Card */}
      <div className="p-4 border-t border-white/10">
        <Link
          href="/profile"
          onClick={() => handleMenuClick("profile")}
          className="backdrop-blur-md bg-white/5 border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-white/20 p-4 rounded-lg flex items-center gap-3 w-full active:scale-95"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
            AE
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm font-semibold truncate">AnimeEnthusiast</div>
            <div className="text-xs text-muted-foreground">Level 15</div>
          </div>
        </Link>
      </div>
    </div>
  )
}
