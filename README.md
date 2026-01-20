# Aurora EduBot

A stunning educational chatbot application built with React, featuring Aurora UI design and glassmorphism effects.

## Features

- **Aurora UI Design**: Beautiful gradient background with animated color blobs
- **Glassmorphism**: Frosted glass components with backdrop blur effects
- **Smooth Animations**: Framer Motion for fluid transitions and interactions
- **Responsive Design**: Built with Tailwind CSS for all screen sizes
- **Modern Icons**: Lucide React icon library

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
aurora-edubot/
├── src/
│   ├── components/
│   │   ├── AuroraBackground.jsx   # Animated gradient background
│   │   └── Layout.jsx              # Main layout with glass header
│   ├── pages/
│   │   ├── Dashboard.jsx           # Home dashboard
│   │   ├── CreateBot.jsx           # Bot creation form
│   │   └── PlayBot.jsx             # Chat interface
│   ├── App.jsx                     # Main app with routing
│   └── index.css                   # Tailwind + custom styles
└── tailwind.config.js              # Tailwind configuration
```

## Routes

- `/` - Dashboard with recent bots and stats
- `/create` - Create a new educational bot
- `/play/:id` - Interactive chat with a bot

## Design System

### Colors
- Aurora Purple: `#8B5CF6`
- Aurora Pink: `#EC4899`
- Aurora Cyan: `#06B6D4`
- Aurora Blue: `#3B82F6`

### Glass Effect
Use the `.glass-panel` utility class for glassmorphism:
```jsx
<div className="glass-panel p-6">
  Your content here
</div>
```
