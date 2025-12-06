"use client"

import { useState } from "react"

interface CommunityPost {
  id: number
  author: string
  avatar: string
  content: string
  timestamp: string
  likes: number
  liked: boolean
  comments: number
  tags: string[]
}

const initialPosts: CommunityPost[] = [
  {
    id: 1,
    author: "AnimeGuru",
    avatar: "/anime-community-avatar.jpg",
    content: "Just finished watching Demon Slayer! The animation quality is absolutely insane. Best anime of the year!",
    timestamp: "2 hours ago",
    likes: 247,
    liked: false,
    comments: 42,
    tags: ["#DemonSlayer", "#Animation", "#Recommendations"],
  },
  {
    id: 2,
    author: "MangaLover",
    avatar: "/manga-anime-fan.jpg",
    content: "Anyone else think the manga adaptation was better than the anime? The pacing feels off in some episodes.",
    timestamp: "4 hours ago",
    likes: 156,
    liked: false,
    comments: 28,
    tags: ["#Manga", "#Anime", "#Discussion"],
  },
]

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts)
  const [newPost, setNewPost] = useState("")

  const handleLike = (id: number) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    )
  }

  const handlePost = () => {
    if (!newPost.trim()) return

    const post: CommunityPost = {
      id: posts.length + 1,
      author: "You",
      avatar: "/diverse-user-avatars.png",
      content: newPost,
      timestamp: "just now",
      likes: 0,
      liked: false,
      comments: 0,
      tags: [],
    }

    setPosts([post, ...posts])
    setNewPost("")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
            Community
          </h1>
          <p className="text-muted-foreground">Connect with fellow anime enthusiasts</p>
        </div>

        {/* Create Post */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 mb-8">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share your thoughts about anime..."
            className="w-full bg-white/10 border border-white/20 rounded-lg p-4 text-white placeholder-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
            rows={4}
          />
          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => setNewPost("")}
              className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg hover:bg-white/20 transition-colors"
            >
              Clear
            </button>
            <button
              onClick={handlePost}
              disabled={!newPost.trim()}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              Post
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-6 hover:border-primary/50 transition-all"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <img src={post.avatar || "/placeholder.svg"} alt={post.author} className="w-10 h-10 rounded-full" />
                  <div>
                    <h3 className="font-semibold">{post.author}</h3>
                    <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <p className="text-foreground mb-4 leading-relaxed">{post.content}</p>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-primary text-sm hover:underline cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                <button
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-all active:scale-95 ${
                    post.liked ? "bg-primary/20 text-primary" : "hover:bg-white/10 text-muted-foreground"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill={post.liked ? "currentColor" : "none"}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  <span className="text-sm font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/10 text-muted-foreground transition-all active:scale-95">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                    />
                  </svg>
                  <span className="text-sm font-medium">{post.comments}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
