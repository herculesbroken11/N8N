# ElevenLabs SDK Integration Guide

This document explains how to integrate the actual ElevenLabs Conversational AI SDK into the SOFIA web app.

## Current Implementation

The current implementation uses a placeholder that simulates the ElevenLabs SDK behavior. To integrate the real SDK, you need to update the `useElevenLabs` hook.

## Steps to Integrate

### 1. Install the SDK

**Note:** The ElevenLabs Conversational AI SDK package (`@11labs/client`) is not yet available on npm. When it becomes available, install it:

```bash
npm install @11labs/client
```

Or add it to `package.json`:
```json
"@11labs/client": "^0.8.0"
```

Then run:
```bash
npm install
```

**Current Status:** The app uses a placeholder implementation that simulates SDK behavior, so the app works without the actual SDK package.

### 2. Update `src/hooks/useElevenLabs.js`

Replace the placeholder implementation with the actual SDK:

```javascript
import { Conversation } from '@11labs/client'

export function useElevenLabs(agentId, onStateChange) {
  const [conversation] = useState(() => new Conversation())
  const [isConnected, setIsConnected] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    // Setup event listeners
    conversation.on('connect', () => {
      setIsConnected(true)
      if (onStateChange) {
        onStateChange('ready', 'READY')
      }
    })

    conversation.on('disconnect', () => {
      setIsConnected(false)
      setIsMuted(false)
      if (onStateChange) {
        onStateChange('idle', '')
      }
    })

    conversation.on('agent_start_speaking', () => {
      if (onStateChange) {
        onStateChange('speaking', 'SPEAKING')
      }
    })

    conversation.on('agent_stop_speaking', () => {
      if (onStateChange) {
        onStateChange('ready', 'READY')
      }
    })

    // User speaking events (if available)
    conversation.on('user_start_speaking', () => {
      if (onStateChange) {
        onStateChange('listening', 'LISTENING')
      }
    })

    conversation.on('user_stop_speaking', () => {
      if (onStateChange) {
        onStateChange('ready', 'READY')
      }
    })

    conversation.on('error', (error) => {
      console.error('ElevenLabs error:', error)
      if (onStateChange) {
        onStateChange('error', getErrorMessage(error))
      }
    })

    // Audio events for lip-sync
    conversation.on('audio', (audioData) => {
      // Process audio data for lip-sync
      // This will depend on the SDK's audio format
    })

    return () => {
      conversation.endSession()
    }
  }, [conversation, onStateChange])

  const startSession = useCallback(async () => {
    try {
      await conversation.startSession({
        agentId: agentId
      })
    } catch (error) {
      console.error('Failed to start session:', error)
      throw error
    }
  }, [conversation, agentId])

  const endSession = useCallback(() => {
    conversation.endSession()
  }, [conversation])

  const setMuted = useCallback((muted) => {
    conversation.setMuted(muted)
    setIsMuted(muted)
  }, [conversation])

  return {
    isConnected,
    isMuted,
    startSession,
    endSession,
    setMuted,
    getAudioLevel: () => {
      // Implement audio level analysis from SDK audio events
      return 0
    }
  }
}
```

### 3. Configure Agent ID

Set your ElevenLabs Agent ID in one of these ways:

**Option A: Environment Variable (Recommended)**
Create a `.env` file in the project root:
```
VITE_ELEVENLABS_AGENT_ID=your_agent_id_here
```

**Option B: Direct Configuration**
Edit `src/config.js`:
```javascript
export const ELEVENLABS_AGENT_ID = 'your_agent_id_here'
```

### 4. Audio Analysis for Lip-Sync

The SDK may provide audio data through events. You'll need to:

1. Listen to audio events from the SDK
2. Analyze the audio data to determine volume levels
3. Update the `mouthOpenness` state in `App.jsx` based on volume

Example:
```javascript
conversation.on('audio', (audioData) => {
  // Calculate volume from audioData
  const volume = calculateVolume(audioData)
  // This should update the mouthOpenness in App.jsx
  // You may need to pass a callback or use a state management solution
})
```

### 5. Testing

After integration:

1. Test microphone permission flow
2. Test connection to ElevenLabs
3. Test mute/unmute functionality
4. Test state transitions (ready → listening → speaking)
5. Test error handling
6. Test lip-sync animation

## SDK Documentation

Refer to the official ElevenLabs Conversational AI SDK documentation for:
- Available events
- Configuration options
- Audio data format
- Error types

## Notes

- The placeholder implementation will continue to work for UI/UX testing
- Replace it with the real SDK before production deployment
- Make sure to handle all error cases properly
- Test on the actual NS Panel Pro device for best results

