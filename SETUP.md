# Aurora EduBot - Setup Guide

## 📦 Installation

### 1. Install Required Dependencies

Run the following command to install Firebase and Gemini AI SDK:

```bash
npm install firebase @google/generative-ai
```

### 2. Configure Environment Variables

1. Copy the environment template:
   ```bash
   cp .env.local.template .env.local
   ```

2. Edit `.env.local` and add your credentials:

   **Firebase Configuration:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select existing one
   - Go to Project Settings > General
   - Scroll down to "Your apps" and click the web icon (</>)
   - Copy the configuration values to your `.env.local`

   **Gemini API Key:**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Click "Create API Key"
   - Copy the key to `VITE_GEMINI_API_KEY` in `.env.local`

### 3. Set Up Firebase Firestore

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select your preferred location
5. Click "Enable"

**Firestore Rules (for development):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /robots/{robotId} {
      allow read, write: if true; // Change this for production!
    }
  }
}
```

### 4. Start Development Server

```bash
npm run dev
```

Your app will be available at `http://localhost:5173`

## 🎯 Usage

### Creating a Robot

```javascript
import { createRobot } from './services';

const newBot = await createRobot({
  name: 'Math Mentor',
  topic: 'Mathematics',
  content: 'Algebra, Geometry, Calculus',
  role: 'A friendly math tutor who loves making complex concepts simple',
  style: 'Encouraging and patient, uses real-world examples',
  apiKey: '', // Optional: leave empty to use env variable
  avatarUrl: 'https://example.com/avatar.png'
});
```

### Chatting with a Robot

```javascript
import { sendMessage, getRobotConfig } from './services';

// Get robot configuration
const robotConfig = await getRobotConfig(robotId);

// Chat history format
const history = [
  { sender: 'user', text: 'What is a quadratic equation?' },
  { sender: 'bot', text: 'A quadratic equation is...' },
  { sender: 'user', text: 'Can you give me an example?' }
];

// Send message and get response
const response = await sendMessage(history, robotConfig);
console.log(response); // Bot's response text
```

### CRUD Operations

```javascript
import {
  createRobot,
  getRobot,
  getAllRobots,
  updateRobot,
  deleteRobot
} from './services';

// Create
const bot = await createRobot({ /* data */ });

// Read one
const singleBot = await getRobot('bot-id-123');

// Read all
const allBots = await getAllRobots();

// Update
const updated = await updateRobot('bot-id-123', {
  name: 'New Name',
  topic: 'New Topic'
});

// Delete
await deleteRobot('bot-id-123');
```

## 🏗️ Architecture

### Service Files

- **[firebase.js](src/services/firebase.js)** - Firebase initialization
- **[robotService.js](src/services/robotService.js)** - Robot CRUD operations
- **[geminiChatService.js](src/services/geminiChatService.js)** - AI chat functionality
- **[index.js](src/services/index.js)** - Unified exports

### Data Structure

#### Robot Document Schema

```javascript
{
  id: 'auto-generated-id',
  name: 'Bot Name',
  topic: 'Subject Area',
  content: 'Content description',
  role: 'Bot persona/role',
  style: 'Speaking style',
  apiKey: 'optional-gemini-key', // null if using env variable
  avatarUrl: 'https://...',
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

#### Chat Message Format

```javascript
{
  sender: 'user' | 'bot',
  text: 'Message content'
}
```

## 🔒 Security Notes

### API Key Storage

You have two options for storing Gemini API keys:

1. **Environment Variable (Recommended):** Set `VITE_GEMINI_API_KEY` in `.env.local`
2. **Per-Robot:** Store `apiKey` in robot document (for multi-tenant scenarios)

### Production Firestore Rules

**⚠️ Important:** Change Firestore rules for production:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /robots/{robotId} {
      // Add authentication
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == resource.data.ownerId;
    }
  }
}
```

## 🛠️ Error Handling

The services include graceful error handling:

- **API Key Missing:** Clear error message
- **Network Issues:** Friendly fallback message
- **Rate Limits:** Retry suggestion
- **Invalid Data:** Validation errors

## 📝 Validation

Use the built-in validation:

```javascript
import { validateRobotConfig } from './services';

const result = validateRobotConfig(robotConfig);
if (!result.valid) {
  console.error('Validation errors:', result.errors);
}
```

## 🧪 Testing API Connection

```javascript
import { testGeminiConnection } from './services';

const result = await testGeminiConnection('your-api-key');
if (result.success) {
  console.log('API is working!', result.response);
} else {
  console.error(result.message);
}
```

## 🚀 Next Steps

1. Install dependencies: `npm install firebase @google/generative-ai`
2. Configure `.env.local` with your credentials
3. Set up Firestore database in Firebase Console
4. Start the dev server: `npm run dev`
5. Test by creating a robot and chatting with it

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
