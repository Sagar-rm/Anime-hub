"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = [
    { name: "Jujutsu Kaisen", year: "2020", rating: "8.7" },
    { name: "Demon Slayer", year: "2019", rating: "8.6" },
    { name: "Solo Leveling", year: "2024", rating: "8.8" },
    { name: "Wind Breaker", year: "2024", rating: "8.4" },
  ]

  const filteredSuggestions = searchQuery
    ? suggestions.filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : recentSearches.map((name) => suggestions.find((s) => s.name === name) || { name, year: "", rating: "" })

  const handleSelect = (name: string) => {
    setSearchQuery(name)
    setShowSuggestions(false)
    setSelectedIndex(-1)

    const newRecents = [name, ...recentSearches.filter((s) => s !== name)].slice(0, 5)
    setRecentSearches(newRecents)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex(Math.min(selectedIndex + 1, filteredSuggestions.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex(Math.max(selectedIndex - 1, -1))
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      handleSelect(filteredSuggestions[selectedIndex].name)
    } else if (e.key === "Escape") {
      setShowSuggestions(false)
    }
  }

  useEffect(() => {
    if (showSuggestions && inputRef.current) {
      inputRef.current.focus()
    }
  }, [showSuggestions])

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 sm:gap-3 backdrop-blur-md bg-white/5 border border-primary/50 rounded-xl px-3 sm:px-4 py-2 sm:py-3 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
        <svg
          className="w-4 sm:w-5 h-4 sm:h-5 text-muted-foreground flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search anime..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setShowSuggestions(true)
            setSelectedIndex(-1)
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none placeholder-muted-foreground text-sm sm:text-base"
          aria-autocomplete="list"
          aria-controls="suggestions"
          aria-expanded={showSuggestions}
        />
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery("")
              setShowSuggestions(false)
            }}
            className="text-muted-foreground hover:text-foreground flex-shrink-0 active:scale-90"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Suggestions */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div
          id="suggestions"
          className="absolute top-full left-0 right-0 mt-2 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl border p-2 space-y-1 sm:space-y-2 z-50 max-h-64 overflow-y-auto"
        >
          {filteredSuggestions.map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(suggestion.name)}
              className={`w-full flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg transition-colors text-left group active:scale-95 ${
                idx === selectedIndex ? "bg-primary/30 border border-primary/50" : "hover:bg-white/10"
              }`}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs sm:text-base flex-shrink-0">
                🎬
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium group-hover:text-accent transition-colors text-xs sm:text-sm truncate">
                  {suggestion.name}
                </p>
                {suggestion.year && (
                  <p className="text-xs text-muted-foreground">
                    {suggestion.year} • {suggestion.rating}⭐
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {showSuggestions && <div className="fixed inset-0 z-40" onClick={() => setShowSuggestions(false)} />}
    </div>
  )
}
