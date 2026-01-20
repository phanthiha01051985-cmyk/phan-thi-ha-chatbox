# Integration Examples

## How to Use the Services in Your Components

### 1. Update Dashboard.jsx to Load Real Robots

**Current code** ([Dashboard.jsx:10](src/pages/Dashboard.jsx#L10)):
```javascript
const [bots] = useState(demoData.bots);
```

**Replace with:**
```javascript
import { getAllRobots } from '../services';

const Dashboard = () => {
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadBots = async () => {
      try {
        setLoading(true);
        const robots = await getAllRobots();
        setBots(robots);
      } catch (err) {
        setError(err.message);
        console.error('Failed to load bots:', err);
      } finally {
        setLoading(false);
      }
    };

    loadBots();
  }, []);

  if (loading) {
    return <div className="text-center text-white">Loading bots...</div>;
  }

  if (error) {
    return <div className="text-center text-red-400">Error: {error}</div>;
  }

  // Rest of component...
};
```

### 2. Update CreateBot.jsx to Save to Firebase

**Current code** ([CreateBot.jsx:20-24](src/pages/CreateBot.jsx#L20-L24)):
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  console.log('Creating bot:', formData);
  // TODO: Implement bot creation logic
};
```

**Replace with:**
```javascript
import { useNavigate } from 'react-router-dom';
import { createRobot } from '../services';

const CreateBot = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    topic: '',
    content: '',
    role: '',
    style: '',
    avatarUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      const newBot = await createRobot(formData);
      console.log('Bot created successfully:', newBot);

      // Navigate to the new bot's chat page
      navigate(`/play/${newBot.id}`);
    } catch (err) {
      setError(err.message);
      console.error('Failed to create bot:', err);
    } finally {
      setLoading(false);
    }
  };

  // Rest of component...
};
```

### 3. Update PlayBot.jsx to Use Real AI Chat

**Current code** ([PlayBot.jsx:23-46](src/pages/PlayBot.jsx#L23-L46)):
```javascript
const handleSend = async (e) => {
  e.preventDefault();
  if (!input.trim()) return;

  const userMessage = {
    id: messages.length + 1,
    sender: 'user',
    text: input,
  };
  setMessages((prev) => [...prev, userMessage]);
  setInput('');
  setIsTyping(true);

  // Simulate bot response
  setTimeout(() => {
    const botMessage = {
      id: messages.length + 2,
      sender: 'bot',
      text: 'That\'s a great question! Let me help you understand this concept...',
    };
    setMessages((prev) => [...prev, botMessage]);
    setIsTyping(false);
  }, 1500);
};
```

**Replace with:**
```javascript
import { useParams } from 'react-router-dom';
import { getRobotConfig, sendMessage } from '../services';

const PlayBot = () => {
  const { id } = useParams(); // Get bot ID from URL
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [robotConfig, setRobotConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load robot configuration on mount
  useEffect(() => {
    const loadRobot = async () => {
      try {
        setLoading(true);
        const config = await getRobotConfig(id);
        setRobotConfig(config);
      } catch (err) {
        setError(err.message);
        console.error('Failed to load robot:', err);
      } finally {
        setLoading(false);
      }
    };

    loadRobot();
  }, [id]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !robotConfig) return;

    // Add user message
    const userMessage = {
      sender: 'user',
      text: input,
    };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    try {
      // Get AI response
      const response = await sendMessage(updatedMessages, robotConfig);

      // Add bot response
      const botMessage = {
        sender: 'bot',
        text: response,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error('Failed to send message:', err);

      // Add error message
      const errorMessage = {
        sender: 'bot',
        text: "I'm sorry, I'm having trouble responding right now. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  if (loading) {
    return <div className="text-center text-white">Loading bot...</div>;
  }

  if (error) {
    return <div className="text-center text-red-400">Error: {error}</div>;
  }

  // Rest of component...
  // Update the header to show robot name
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="glass-panel sticky top-0 z-10 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aurora-purple to-aurora-pink flex items-center justify-center text-white font-bold">
            {robotConfig?.name?.charAt(0) || 'B'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{robotConfig?.name}</h2>
            <p className="text-sm text-white/60">{robotConfig?.topic}</p>
          </div>
        </div>
      </div>

      {/* Rest of chat UI... */}
    </div>
  );
};
```

## Complete Integration Checklist

- [ ] Install dependencies: `npm install firebase @google/generative-ai`
- [ ] Set up `.env.local` with Firebase and Gemini credentials
- [ ] Create Firestore database in Firebase Console
- [ ] Update [Dashboard.jsx](src/pages/Dashboard.jsx) to load real robots
- [ ] Update [CreateBot.jsx](src/pages/CreateBot.jsx) to save to Firebase
- [ ] Update [PlayBot.jsx](src/pages/PlayBot.jsx) to use AI chat
- [ ] Test creating a new bot
- [ ] Test chatting with the bot
- [ ] Add loading states and error handling
- [ ] Update UI to show robot avatars from `avatarUrl` field

## Optional Enhancements

### Add Loading Spinner Component

```javascript
// src/components/LoadingSpinner.jsx
export const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-aurora-cyan"></div>
  </div>
);
```

### Add Error Boundary

```javascript
// src/components/ErrorBoundary.jsx
import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center text-red-400 p-8">
          <h2>Something went wrong</h2>
          <p className="text-sm text-white/60 mt-2">{this.state.error?.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### Add Custom Hook for Chat

```javascript
// src/hooks/useChat.js
import { useState, useEffect } from 'react';
import { getRobotConfig, sendMessage } from '../services';

export const useChat = (robotId) => {
  const [messages, setMessages] = useState([]);
  const [robotConfig, setRobotConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadRobot = async () => {
      try {
        setLoading(true);
        const config = await getRobotConfig(robotId);
        setRobotConfig(config);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadRobot();
  }, [robotId]);

  const send = async (text) => {
    if (!text.trim() || !robotConfig) return;

    const userMessage = { sender: 'user', text };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setSending(true);

    try {
      const response = await sendMessage(updatedMessages, robotConfig);
      setMessages(prev => [...prev, { sender: 'bot', text: response }]);
    } catch (err) {
      setError(err.message);
      setMessages(prev => [
        ...prev,
        { sender: 'bot', text: "Sorry, I couldn't respond. Please try again." }
      ]);
    } finally {
      setSending(false);
    }
  };

  return { messages, robotConfig, loading, sending, error, send };
};

// Usage in PlayBot.jsx:
// const { messages, robotConfig, loading, sending, send } = useChat(id);
// send(input);
```

## Testing Your Integration

### 1. Test Robot Creation

```javascript
// In browser console or CreateBot form:
const testBot = {
  name: 'Science Sam',
  topic: 'Physics',
  content: 'Mechanics, Thermodynamics, Electromagnetism',
  role: 'An enthusiastic physics teacher who loves experiments',
  style: 'Energetic and uses lots of real-world examples',
  avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=science'
};

// Submit the form and verify it appears in Dashboard
```

### 2. Test Chat Functionality

1. Navigate to a bot's chat page
2. Send a message: "What is Newton's First Law?"
3. Verify the bot responds in character with the configured style
4. Check that the system prompt is working (bot stays in persona)

### 3. Test Error Handling

1. Temporarily disable internet connection
2. Try sending a message
3. Verify graceful error message appears
4. Reconnect and verify it works again

## Environment Variables Summary

```bash
# Required for Firebase
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Required for Gemini AI
VITE_GEMINI_API_KEY=
```

All services are now ready to use! Follow the integration steps above to connect them to your UI components.
