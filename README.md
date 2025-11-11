# BetSmart AI - Football Betting Suggestions Platform

A modern, stylish web application that provides football bet suggestions in natural language through an AI-powered chat interface. Built for entertainment purposes only.

## Features

- **Interactive Chat Interface**: Get intelligent football betting suggestions by simply asking questions in natural language
- **Video Hero Section**: Engaging landing page with football-themed video background
- **Smooth Image Carousel**: Full-width automatic carousel showcasing football betting imagery
- **Dark/Light Mode**: Seamless theme switching for user preference
- **Admin Dashboard**: Comprehensive dashboard with statistics, user activity, and system health metrics
- **Modern UI**: Built with TailwindCSS and shadcn/ui for a sleek, professional look
- **Fully Responsive**: Optimized for all screen sizes

## Tech Stack

- **React.js** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
football_betting/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── ImageCarousel.tsx
│   │   ├── Navigation.tsx
│   │   └── ThemeToggle.tsx
│   ├── contexts/
│   │   └── ThemeProvider.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   └── betSuggestions.ts
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── ChatPage.tsx
│   │   └── AdminPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Pages

### Landing Page (`/`)
- Full-screen video hero section with call-to-action
- Smooth image carousel
- Feature showcase section
- Footer with disclaimer

### Chat Page (`/chat`)
- Real-time chat interface
- AI-powered bet suggestions
- Message history
- Responsive design

### Admin Dashboard (`/admin`)
- User statistics
- Active chats monitoring
- Popular queries tracking
- System health metrics

## Features in Detail

### Theme Toggle
Users can switch between dark and light modes using the toggle button in the navigation bar. The preference is saved in localStorage.

### Bet Suggestions
The chat interface analyzes user queries and provides 3-4 football betting suggestions with:
- Team recommendations
- Outcome predictions
- Confidence percentages
- Reasoning based on various factors

### Image Carousel
- Auto-playing carousel with 4-second intervals
- Smooth fade transitions (1-second duration)
- Interactive navigation dots
- Full-width responsive design

## Customization

### Updating Carousel Images
Edit the `carouselImages` array in `src/components/ImageCarousel.tsx`:
```typescript
const carouselImages = [
  "your-image-url-1.jpg",
  "your-image-url-2.jpg",
  // ... more images
]
```

### Updating Hero Video
Change the video source in `src/pages/LandingPage.tsx`:
```html
<source src="your-video-url.mp4" type="video/mp4" />
```

### Theme Colors
Modify theme colors in `src/index.css` under the `:root` and `.dark` selectors.

## Important Disclaimer

This platform is designed for **entertainment purposes only**. It does not handle any financial transactions and should not be used for actual gambling decisions. Always gamble responsibly.

## License

This project is for educational and entertainment purposes.
