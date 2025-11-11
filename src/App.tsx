import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./contexts/ThemeProvider"
import { Navigation } from "./components/Navigation"
import { LandingPage } from "./pages/LandingPage"
import { ChatPage } from "./pages/ChatPage"
import { AdminPage } from "./pages/AdminPage"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="football-betting-theme">
      <Router>
        <div className="min-h-screen">
          <Navigation />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
