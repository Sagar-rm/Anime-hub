"use client"

import { useState } from "react"
import Link from "next/link"
import Sidebar from "@/components/sidebar"
import HeroPanel from "@/components/hero-panel"
import ProgressTracker from "@/components/progress-tracker"
import WatchingSlider from "@/components/watching-slider"
import AnimeListsTabs from "@/components/anime-lists-tabs"
import CommunityFeed from "@/components/community-feed"
import Leaderboard from "@/components/leaderboard"
import Recommendations from "@/components/recommendations"
import SearchBar from "@/components/search-bar"
import MobileNav from "@/components/mobile-nav"

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState("home")

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar - Hidden on mobile */}
      <div className="hidden lg:flex lg:w-64 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()} className="h-full">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24 lg:pb-0">
        <div className="min-h-screen">
          {/* Mobile Header */}
          <div className="lg:hidden sticky top-0 z-30 backdrop-blur-md bg-white/5 border border-white/10 border-b">
            <div className="flex items-center justify-between p-4">
              <Link
                href="/"
                className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"
              >
                AnimeHub
              </Link>
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors active:bg-white/20"
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Search Bar - Sticky */}
          <div className="sticky top-12 lg:top-0 z-20 backdrop-blur-md bg-white/5 border border-white/10 border-b">
            <div className="max-w-7xl mx-auto p-4">
              <SearchBar />
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-6 lg:space-y-8">
            {/* Hero Welcome Panel */}
            <HeroPanel />

            {/* Progress Tracker & Stats */}
            <ProgressTracker />

            {/* Currently Watching */}
            <WatchingSlider />

            {/* Anime Lists Tabs */}
            <AnimeListsTabs />

            {/* Community & Leaderboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              <div className="lg:col-span-2">
                <CommunityFeed />
              </div>
              <div>
                <Leaderboard />
              </div>
            </div>

            {/* Recommendations */}
            <Recommendations />

            {/* Quick Links to New Pages */}
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Explore More</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                <Link
                  href="/browse"
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all active:scale-95 text-center"
                >
                  <span className="text-2xl mb-2 block">🎬</span>
                  <span className="text-sm font-semibold">Browse</span>
                </Link>
                <Link
                  href="/saved"
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all active:scale-95 text-center"
                >
                  <span className="text-2xl mb-2 block">📋</span>
                  <span className="text-sm font-semibold">My List</span>
                </Link>
                <Link
                  href="/community"
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all active:scale-95 text-center"
                >
                  <span className="text-2xl mb-2 block">🧑‍🤝‍🧑</span>
                  <span className="text-sm font-semibold">Community</span>
                </Link>
                <Link
                  href="/stats"
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all active:scale-95 text-center"
                >
                  <span className="text-2xl mb-2 block">📈</span>
                  <span className="text-sm font-semibold">Stats</span>
                </Link>
                <Link
                  href="/profile"
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all active:scale-95 text-center"
                >
                  <span className="text-2xl mb-2 block">👤</span>
                  <span className="text-sm font-semibold">Profile</span>
                </Link>
                <Link
                  href="/settings"
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all active:scale-95 text-center"
                >
                  <span className="text-2xl mb-2 block">⚙️</span>
                  <span className="text-sm font-semibold">Settings</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav activeNav={activeNav} setActiveNav={setActiveNav} />
    </div>
  )
}
