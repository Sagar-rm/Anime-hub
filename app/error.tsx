"use client"

import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
          Oops!
        </h1>
        <p className="text-2xl font-semibold mb-2">Something went wrong</p>
        <p className="text-muted-foreground mb-8">{error.message || "An unexpected error occurred."}</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-6 py-3 bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 transition-colors inline-block"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  )
}
