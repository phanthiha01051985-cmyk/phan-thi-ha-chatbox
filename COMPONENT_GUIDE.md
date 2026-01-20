# Aurora EduBot - Component Guide

## How to Use Components

### AuroraBackground

The foundational component that creates the animated Aurora effect.

```jsx
import AuroraBackground from './components/AuroraBackground';

function MyPage() {
  return (
    <AuroraBackground>
      <YourContent />
    </AuroraBackground>
  );
}
```

**Features:**
- 4 animated color blobs (purple, pink, cyan, blue)
- Infinite floating animation
- Automatically positions content above background
- No props required - just wrap your content

---

### Layout

Main layout component with glass header and navigation.

```jsx
import Layout from './components/Layout';

function App() {
  return (
    <Layout>
      <YourPageContent />
    </Layout>
  );
}
```

**Features:**
- Sticky glass header
- Animated logo with hover effect
- Automatic active route highlighting
- Responsive navigation
- Includes AuroraBackground wrapper

---

### Glass Panel Utility Class

Use the `.glass-panel` class on any element for instant glassmorphism.

```jsx
<div className="glass-panel p-6">
  <h2>Your Content</h2>
  <p>Beautiful frosted glass effect!</p>
</div>
```

**Effect includes:**
- Semi-transparent background
- Backdrop blur
- Subtle border
- Premium shadow
- Rounded corners

---

## Page Components

### Dashboard

```jsx
import Dashboard from './pages/Dashboard';
```

Shows:
- Welcome section
- Recent bots grid
- Statistics cards
- All with entrance animations

### CreateBot

```jsx
import CreateBot from './pages/CreateBot';
```

Features:
- Bot name input
- Subject selection
- Description textarea
- Difficulty radio buttons
- Gradient submit button

### PlayBot

```jsx
import PlayBot from './pages/PlayBot';
```

Includes:
- Chat message display
- User/Bot avatars
- Message input
- Typing indicator
- Auto-scroll

---

## Animation Patterns

### Hover Scale Effect

```jsx
import { motion } from 'framer-motion';

<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive Element
</motion.div>
```

### Entrance Animation

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Fades in from below
</motion.div>
```

### Staggered Animation

```jsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    {item.content}
  </motion.div>
))}
```

---

## Color Usage

### Text Gradients

```jsx
<h1 className="bg-gradient-to-r from-aurora-purple via-aurora-pink to-aurora-cyan bg-clip-text text-transparent">
  Gradient Text
</h1>
```

### Background Gradients

```jsx
<button className="bg-gradient-to-r from-aurora-purple to-aurora-cyan">
  Click Me
</button>
```

### Individual Colors

```jsx
<Icon className="text-aurora-cyan" />
<div className="bg-aurora-purple/20">Semi-transparent</div>
```

---

## Form Styling

### Input Fields

```jsx
<input
  type="text"
  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl
             focus:outline-none focus:ring-2 focus:ring-aurora-purple/50
             focus:border-aurora-purple transition-all text-white
             placeholder-white/30"
  placeholder="Enter text..."
/>
```

### Buttons

```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="bg-gradient-to-r from-aurora-purple via-aurora-pink to-aurora-cyan
             p-4 rounded-xl font-semibold text-white shadow-lg
             hover:shadow-xl transition-all"
>
  Submit
</motion.button>
```

---

## Icons

Using Lucide React:

```jsx
import { Sparkles, Home, Plus, Send, Bot, User } from 'lucide-react';

<Sparkles className="w-6 h-6 text-aurora-cyan" />
<Home className="w-5 h-5" />
```

Available throughout the app:
- Sparkles (logo)
- Home, Plus, Play (navigation)
- BookOpen, Clock, Star (dashboard)
- Wand2, Save (create)
- Send, Bot, User, Loader (chat)

---

## Responsive Grid Patterns

### 3-Column Grid

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <GlassCard />
  <GlassCard />
  <GlassCard />
</div>
```

### Chat Layout

```jsx
<div className="h-[calc(100vh-12rem)] flex flex-col">
  <div className="flex-1 overflow-y-auto">Messages</div>
  <form>Input</form>
</div>
```

---

## Best Practices

1. **Always use glass-panel for cards**: Maintains consistent design
2. **Add hover states**: All interactive elements should respond
3. **Use motion components**: Framer Motion for all animations
4. **Gradient text for headings**: Makes important text stand out
5. **Consistent spacing**: Use Tailwind's spacing scale (p-4, p-6, p-8)
6. **White with opacity for text**: Maintains glassmorphism aesthetic
7. **Round corners generously**: rounded-xl or rounded-2xl for modern look

---

## Quick Start Template

```jsx
import { motion } from 'framer-motion';
import { YourIcon } from 'lucide-react';

const NewPage = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8"
      >
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <YourIcon className="w-10 h-10 text-aurora-cyan" />
          <span className="bg-gradient-to-r from-aurora-purple via-aurora-pink to-aurora-cyan bg-clip-text text-transparent">
            Your Title
          </span>
        </h1>
        <p className="text-white/70 text-lg mt-4">
          Your description
        </p>
      </motion.div>

      {/* Content Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-6"
          >
            Your content
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NewPage;
```

This template includes:
- Entrance animations
- Glass panels
- Gradient text
- Hover effects
- Responsive grid
- Proper spacing
- Aurora color usage
