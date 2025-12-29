# Quick Start Guide

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure ElevenLabs Agent ID:**
   
   Edit `src/config.js` and replace `YOUR_AGENT_ID_HERE` with your actual ElevenLabs Agent ID:
   ```javascript
   export const ELEVENLABS_AGENT_ID = 'your-actual-agent-id'
   ```
   
   Or use an environment variable by creating a `.env` file:
   ```
   VITE_ELEVENLABS_AGENT_ID=your-actual-agent-id
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The app will be available at `http://localhost:3000`
   - Make sure to use HTTPS or localhost for microphone access
   - Grant microphone permissions when prompted

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy to your NS Panel Pro device.

## Features Implemented

✅ **Complete UI Layout**
- Header (50px) with time and logo
- Avatar area (330px) with animations
- Footer (100px) with buttons and status message

✅ **All Components**
- Header component with live time display
- Avatar component with state-based animations
- MicButton (mute/unmute) with 3 states
- StatusMessage with gray text
- ConversationButton (start/stop) with 2 states

✅ **State Management**
- IDLE, CONNECTING, READY, LISTENING, SPEAKING, ERROR states
- MUTED overlay state
- Proper state transitions

✅ **Animations**
- Idle: Slow breathing (4s)
- Connecting: Fast pulse (1s)
- Ready: Medium pulse (2.5s)
- Listening: Attentive pulse (1.5s)
- Speaking: Pulse + lip-sync (2s)
- Error: Shake animation

✅ **Error Handling**
- Microphone permission validation
- Internet connection check
- Connection error handling
- User-friendly error messages

✅ **ElevenLabs Integration (Placeholder)**
- Hook structure ready for SDK integration
- See `ELEVENLABS_INTEGRATION.md` for integration steps
- **Note:** The SDK package is not yet available on npm, so the app uses a placeholder implementation

## Testing the App

1. **Start the app** - Click the purple Start button
2. **Grant microphone permission** - Allow access when prompted
3. **Wait for connection** - Status will show "CONNECTING" then "READY"
4. **Test mute/unmute** - Click the green mic button
5. **Test stop** - Click the green Stop button to end session

## Notes

- The current implementation uses a placeholder for the ElevenLabs SDK
- Replace the `useElevenLabs` hook with actual SDK integration (see `ELEVENLABS_INTEGRATION.md`)
- The app is designed for 480×480px screens (NS Panel Pro)
- All colors, dimensions, and animations match the technical specification

## Troubleshooting

**Microphone not working:**
- Ensure you're using HTTPS or localhost
- Check browser permissions
- Verify microphone is connected and working

**Connection errors:**
- Check internet connection
- Verify ElevenLabs Agent ID is correct
- Check browser console for detailed errors

**Styling issues:**
- Ensure viewport is set to 480×480px
- Check that all CSS files are loaded
- Verify browser supports CSS gradients

