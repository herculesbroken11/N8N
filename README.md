# SOFIA v2 - NSPanel Pro Conversational AI

AI-powered conversational avatar for Sonoff NSPanel Pro with ElevenLabs integration.

## Project Structure

```
Code/
├── backend/          # Express proxy server (keeps API key secure)
│   ├── index.js
│   ├── package.json
│   └── .env          # Create this with your API key
├── frontend/         # React application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:
```
ELEVENLABS_API_KEY=sk_063813b199dc6f3aedd2519e7ea893b3add2cc319386bbb6
PORT=3001

# Optional: Use proxy to bypass Cloudflare (if getting 403 errors)
# PROXY_URL=http://proxy.example.com:8080
# Or for authenticated proxy: PROXY_URL=http://user:pass@proxy.example.com:8080
```

Start the backend:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env` (optional, defaults work for local dev):
```
VITE_ELEVENLABS_AGENT_ID=your_agent_id_here
VITE_CUSTOMER_ID=customer123
VITE_PROXY_URL=http://localhost:3001
```

Start the frontend:
```bash
npm run dev
```

## Features

✅ **Secure API Key Management** - API key stored server-side only, never exposed to browser
✅ **Audio Loop Prevention** - Avatar won't listen to itself when speaking
✅ **Customer Context** - `customerId` parameter passed to ElevenLabs for N8N routing
✅ **Conversation History** - Each customer gets their own conversation context
✅ **Lip-Sync** - Real-time mouth animation based on audio output

## API Key Permissions Required

Your ElevenLabs API key needs:
- ✅ **Text to Speech**: Access
- ✅ **Speech to Text**: Access  
- ✅ **ElevenLabs Agents**: Write

## N8N Integration

The `customer_id` dynamic variable is passed to ElevenLabs and will be available in your webhook payload. Use this to route conversations to the correct customer workflow in N8N.

## Security Notes

- ⚠️ **Never commit `.env` files** - They're in `.gitignore`
- ⚠️ **API key stays on backend** - Frontend only receives temporary signed URLs
- ⚠️ **Use environment variables** - Set `VITE_CUSTOMER_ID` per deployment
