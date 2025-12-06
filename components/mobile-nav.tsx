"use client"

import Link from "next/link"

interface MobileNavProps {
  activeNav: string
  setActiveNav: (nav: string) => void
}

export default function MobileNav({ activeNav, setActiveNav }: MobileNavProps) {
  const navItems = [
    { icon: "🏠", label: "Home", id: "home", href: "/" },
    { icon: "🎬", label: "Anime", id: "anime", href: "/browse" },
    { icon: "🧑‍🤝‍🧑", label: "Community", id: "community", href: "/community" },
    { icon: "👤", label: "Profile", id: "profile", href: "/profile" },
    { icon: "⚙️", label: "Settings", id: "settings", href: "/settings" },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:hidden backdrop-blur-md bg-white/5 border border-white/10 border-t z-40">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setActiveNav(item.id)}
            className={`flex-1 py-4 px-2 flex flex-col items-center gap-1 text-center transition-all duration-300 active:scale-95 ${
              activeNav === item.id ? "text-accent bg-primary/10" : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label={item.label}
            aria-current={activeNav === item.id ? "page" : undefined}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
