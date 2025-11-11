import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ImageCarousel } from "@/components/ImageCarousel";
import { Sparkles, TrendingUp, Shield, MessageSquare } from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://www.pexels.com/download/video/6104270/"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Smart Football Betting
            <span className="block text-primary mt-2">
              Predictions Powered by AI
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Get intelligent football bet suggestions in natural language.
            Entertainment-focused predictions for your favorite matches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/chat">
              <Button size="lg" className="text-lg px-8 py-6 gap-2">
                <MessageSquare className="h-5 w-5" />
                Start Chatting
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              Learn More
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="w-full">
        <ImageCarousel />
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 bg-linear-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Why Choose BetSmart AI?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                AI-Powered Insights
              </h3>
              <p className="text-muted-foreground">
                Get intelligent predictions based on advanced algorithms
                analyzing team performance, player statistics, and historical
                data.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Natural Language</h3>
              <p className="text-muted-foreground">
                Simply ask questions in plain English and receive clear,
                easy-to-understand betting suggestions with detailed
                explanations.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Entertainment Only</h3>
              <p className="text-muted-foreground">
                No financial transactions, no pressure. Pure
                entertainment-focused predictions to enhance your football
                watching experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-linear-to-br from-primary/10 via-background to-blue-500/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of football fans getting smart betting suggestions
          </p>
          <Link to="/chat">
            <Button size="lg" className="text-lg px-8 py-6">
              Start Your First Chat
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-card/50">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 BetSmart AI. For entertainment purposes only.</p>
          <p className="text-sm mt-2">Please gamble responsibly.</p>
        </div>
      </footer>
    </div>
  );
}
