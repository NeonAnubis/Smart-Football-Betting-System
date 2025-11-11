import { Link } from "react-router-dom"
import { ThemeToggle } from "./ThemeToggle"
import { Button } from "./ui/button"
import { Trophy, MessageSquare, LayoutDashboard } from "lucide-react"

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <Trophy className="h-6 w-6 text-primary" />
            <span className="bg-linear-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              BetSmart AI
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/chat">
              <Button variant="ghost" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Chat
              </Button>
            </Link>
            <Link to="/admin">
              <Button variant="ghost" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                Admin
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
