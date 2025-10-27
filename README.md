<div align="center" >
  <br/>
  <br/>
  <img src="/src/assets/svg/nextsound.svg" alt="NextSound logo" width="80" height="auto" />
  <h1>NextSound</h1>
  <br/>

  <p >
A modern music discovery and playback app built with React and TypeScript. <br/> 
Browse tracks, albums, and artists using Spotify's API, with advanced queue management and search capabilities.
  </p>
</div>

<br/>
<br/>

## Features

### 🎵 Music Discovery
- **Dual Mode Operation**: Works with or without Spotify API credentials
- **Demo Mode**: Curated 2024-2025 chart toppers, works immediately after setup
- **Spotify Integration**: Access to millions of tracks, albums, and artists
- **Advanced Search**: Intelligent search with Spotify API integration
- **Quality Content**: Real-time access to latest music and trending tracks

### 🎧 Advanced Queue Management
- **Persistent Queue**: Save and restore your queue across sessions with localStorage
- **Drag & Drop Reordering**: Reorder songs by dragging (powered by @dnd-kit)
- **Now Playing Section**: Highlighted display of current song with blue gradient styling
- **Queue Controls**: Clear queue, remove duplicates, and smart queue management
- **Keyboard Shortcuts**: Toggle queue sidebar with Cmd+Q / Ctrl+Q
- **Queue Count Badge**: Visual indicator showing number of songs in queue
- **Smart Index Management**: Automatic current index adjustment when reordering

### 🎨 UI & Experience
- **Command Palette**: Universal search (Cmd+K / Ctrl+K) for tracks, albums, artists
- **Theme Switching**: Dark/Light mode with persistent theme preferences
- **Responsive Design**: Mobile-first approach with adaptive sidebar behavior
- **Loading States**: Skeleton screens and smooth loading transitions
- **Error Handling**: Comprehensive error boundaries and graceful fallbacks
- **Demo Mode Badge**: Clear indication when running without API credentials

### 🎮 Mini Player Features
- **Full Playback Controls**: Play, pause, skip, shuffle, and repeat modes
- **Interactive Progress Bar**: Visual timeline with seek functionality
- **Volume Control**: Adjustable volume slider with mute toggle
- **Minimize/Expand**: Compact floating player for multitasking
- **Audio Visualizer**: Animated visual feedback during playback
- **Track Info Display**: Song title, artist, and album art with live updates
- **Favorite Toggle**: Heart button for favoriting tracks
- **Time Display**: Current time and total duration in MM:SS format

### 🔍 Smart Search & Discovery
- **Command Palette**: Search tracks, albums, artists, and playlists (Cmd+K)
- **Real-time Results**: Live search with categorized results
- **Recent Items**: Quick access to recently played content
- **Keyboard Navigation**: Arrow keys navigation and Enter to select
- **Type Badges**: Color-coded badges for tracks, albums, artists, playlists
- **Search History**: Persistent search history with clear option

<br/>

## How it works

NextSound runs in two modes depending on your setup:

### Demo mode (no API needed)
Without API credentials:
- Curated collection of 2024-2025 chart toppers
- Works immediately after `git clone` and `npm install`
- Real album artwork and track metadata
- Features artists like Billie Eilish, Harry Styles, Morgan Wallen, and more

Benefits:
- Perfect for trying out the app quickly
- No API setup required
- Images load from Spotify CDN
- Shows off the full UI

<br/>


### With Spotify API (recommended)
If you have Spotify API credentials:
- Real-time access to Spotify's music catalog
- Search across millions of tracks, albums, and artists
- Latest trending songs and new releases
- All features available

Requires:
- Spotify API credentials in `.env` file
- Backend server running for CORS handling

<br/>


The app automatically detects which mode to use.

<br/>


## :camera: Screenshots

### Hero Section 
<kbd><img width="800" alt="NextSound Hero Section and Track Grid" src="./src/assets/images/hero.png"></kbd>

<br/>

### Homepage
<kbd><img width="800" alt="NextSound Homepage with Music Content" src="./src/assets/images/all-songs.png"></kbd>


<br/>
<br/>

## Keyboard Shortcuts

NextSound supports powerful keyboard shortcuts for efficient navigation:

| Shortcut | Action |
|----------|--------|
| `Cmd+K` / `Ctrl+K` | Open Command Palette |
| `Cmd+Q` / `Ctrl+Q` | Toggle Queue Sidebar |
| `Esc` | Close Command Palette or Queue |
| `↑` / `↓` | Navigate search results |
| `Enter` | Select from search results |
| `Space` | Play/Pause current track |

**Note:** These shortcuts work globally when the respective components are active.

### 🎧 Queue Shortcuts
- Toggle queue sidebar with `Cmd+Q` / `Ctrl+Q`
- Navigate queue with keyboard when sidebar is open

<br/>

## Getting Started

### Prerequisites

You need **Node.js 18+** and **npm**.

### Installation

```bash
# Clone the repository
git clone https://github.com/natashaongiscoding/music-app.git
cd music-app

# Install dependencies
npm install
```

### Available Commands

#### Development
```bash
# Start the frontend only (demo mode)
npm run dev
# Opens on http://localhost:5173

# Start frontend with backend server (full Spotify integration)
npm run dev:full

# Start backend server only
npm run server:dev

# Start production build
npm start
```

#### Backend
```bash
# Start backend server in development mode
npm run server:dev

# Start backend server in production mode
npm run server
```

#### Build
```bash
# Build the frontend
npm run build

# Preview production build
npm run preview
```

### Setting Up Spotify API Integration

1. Create a [Spotify Developer Account](https://developer.spotify.com/) and create a new app
2. Get your **Client ID** and **Client Secret** from the app dashboard
3. Create a `.env` file in the root directory:
   ```bash
   # Create .env file
   touch .env
   ```
4. Add your credentials to `.env`:
   ```env
   VITE_SPOTIFY_CLIENT_ID=your_client_id_here
   VITE_SPOTIFY_CLIENT_SECRET=your_client_secret_here
   ```
5. Start the full application:
   ```bash
   npm run dev:full
   ```

**Note:** Without API credentials, the app runs in demo mode with a curated collection of 2024-2025 hits.

<br/>


## Build

```bash
npm run build
npm run preview
```

<br/>

## Tech Stack

### Frontend
- **Framework:** React 18, TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS, PostCSS, Autoprefixer
- **UI Components:** Radix UI, shadcn/ui, React Aria Components
- **Routing:** React Router v6

### State Management
- **State:** Zustand (for queue and global state)
- **API State:** Redux Toolkit with RTK Query (for Spotify integration)

### UI/UX Libraries
- **Animations:** Framer Motion
- **Drag & Drop:** @dnd-kit
- **Icons:** Lucide React, React Icons
- **Loading:** React Loading Skeleton
- **Lazy Loading:** React Lazy Load Image Component

### Backend & API
- **Backend:** Node.js, Express.js (CORS proxy)
- **API:** Spotify Web API
- **Mocking:** MSW (Mock Service Worker)

### Development Tools
- **Linting:** ESLint
- **Process Manager:** Concurrently, Nodemon
- **Hot Module Replacement:** Vite HMR for fast development

<br>

## Troubleshooting

### Common Issues

**CORS Errors with Spotify API**
- **Problem:** API requests fail due to CORS restrictions
- **Solution:** Ensure the backend server is running (`npm run dev:full` or `npm run server:dev`)
- **Details:** Spotify Web API cannot be called directly from browsers due to CORS policy

**Missing Environment Variables**
- **Problem:** App shows "No music data available" or API errors
- **Solution:** Check that `.env` file exists with valid Spotify credentials
- **Reference:** See the "Setting Up Spotify API Integration" section above for detailed setup instructions

**Port Conflicts**
- **Frontend (Port 5173):** Check if another Vite/dev server is running
- **Backend (Port 3001):** Check if another Express server is using the port
- **Solution:** Kill existing processes or modify port configuration

**Build/TypeScript Errors**
- **Problem:** TypeScript compilation errors during build
- **Solution:** Run `npm run build` to see specific error details
- **Common fix:** Ensure all dependencies are installed (`npm install`)

<br/>

### Getting Help
- See the "Setting Up Spotify API Integration" section above for API setup guidance
- Check the [Spotify Developer Dashboard](https://developer.spotify.com/) for API documentation
- [Reach out to the NextWork community to ask your question!](https://community.nextwork.org/c/i-have-a-question/)

---

<div align="center">
  <p>Built with ❤️ for music lovers everywhere</p>
  <p>Discover your next favorite track with NextSound</p>
</div>
