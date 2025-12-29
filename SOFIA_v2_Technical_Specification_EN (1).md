# SOFIA WEB APP v2 - Technical Specification Document

**Version:** 2.0  
**Date:** November 24, 2025  
**Target Device:** NS Panel Pro (480×480px touchscreen)  
**Technology:** React + ElevenLabs Conversational AI SDK

---

## TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [Technical Requirements](#2-technical-requirements)
3. [Layout Specification](#3-layout-specification)
4. [UI Components](#4-ui-components)
5. [Application States](#5-application-states)
6. [User Interactions](#6-user-interactions)
7. [ElevenLabs SDK Integration](#7-elevenlabs-sdk-integration)
8. [Avatar Animations](#8-avatar-animations)
9. [Error Handling](#9-error-handling)
10. [Color Palette & Styling](#10-color-palette--styling)
11. [Component Architecture](#11-component-architecture)
12. [Implementation Checklist](#12-implementation-checklist)

---

## 1. PROJECT OVERVIEW

### 1.1 What is Sofia?

Sofia is a **voice assistant web application** designed specifically for the **NS Panel Pro** device (480×480px touchscreen, wall-mounted). The app provides a conversational AI experience using **ElevenLabs Conversational AI SDK**.

### 1.2 Design Philosophy

This is a **simplified version (v2)** focused on:
- **Avatar-centric UI** - The avatar is the main visual element
- **Minimal interaction** - Only 2 buttons needed
- **Status messages** - Central text area for all feedback
- **Direct SDK integration** - No proxy server needed

### 1.3 What This App Does

1. User taps **Start** button to begin conversation
2. App connects to ElevenLabs Conversational AI
3. User speaks naturally, Sofia (AI) responds
4. User can **Mute/Unmute** microphone during conversation
5. User taps **Stop** to end conversation

### 1.4 What This App Does NOT Do

- ❌ No wake word detection ("Hey Sofia")
- ❌ No push-to-talk mechanics
- ❌ No visible waveform/audio visualizer
- ❌ No text canvas/display area
- ❌ No multiple conversation modes
- ❌ No toast notifications
- ❌ No proxy server required

---

## 2. TECHNICAL REQUIREMENTS

### 2.1 Target Device

| Property | Value |
|----------|-------|
| Device | NS Panel Pro |
| Screen Resolution | 480 × 480 pixels |
| Screen Type | Touchscreen (capacitive) |
| Orientation | Portrait (square) |
| Mounting | Wall-mounted |

### 2.2 Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend Framework | React 18+ |
| Voice AI | ElevenLabs Conversational AI SDK |
| Styling | CSS3 (or TailwindCSS) |
| Build Tool | Vite (recommended) |
| Deployment | Static files (served via HTTPS) |

### 2.3 Browser Requirements

- Modern Chromium-based browser
- WebRTC support (for audio)
- MediaDevices API (for microphone access)

### 2.4 External Dependencies

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "@11labs/client": "latest"
  }
}
```

---

## 3. LAYOUT SPECIFICATION

### 3.1 Screen Layout Overview

The screen is divided into **3 fixed zones**:

```
┌─────────────────────────────────────────────────┐
│                  HEADER (50px)                  │
│  [TIME]                              [LOGO]     │
├─────────────────────────────────────────────────┤
│                                                 │
│                                                 │
│                                                 │
│               AVATAR AREA (330px)               │
│                                                 │
│                    ┌─────┐                      │
│                    │     │                      │
│                    │ 👩  │  Avatar              │
│                    │     │  (centered)          │
│                    └─────┘                      │
│                                                 │
│                                                 │
├─────────────────────────────────────────────────┤
│                  FOOTER (100px)                 │
│   [🎤]         STATUS MESSAGE           [▶️]   │
│   MIC              TEXT                 START   │
└─────────────────────────────────────────────────┘

Height calculation: 50 + 330 + 100 = 480px ✓
```

### 3.2 Zone Specifications

| Zone | Height | Width | Position |
|------|--------|-------|----------|
| Header | 50px | 480px | Fixed top |
| Avatar Area | 330px | 480px | Middle |
| Footer | 100px | 480px | Fixed bottom |
| **Total** | **480px** | **480px** | - |

---

### 3.3 HEADER ZONE (50px)

```
┌─────────────────────────────────────────────────┐
│                                                 │
│   09:02                                 SoFIA   │
│   ↑                                       ↑     │
│   Time                                   Logo   │
│   (left)                               (right)  │
│                                                 │
└─────────────────────────────────────────────────┘
Height: 50px
```

#### Header Elements:

| Element | Position | Size | Content |
|---------|----------|------|---------|
| Time | Left (15px margin) | 24px font | Current time "HH:MM" |
| Logo | Right (15px margin) | 35px height | Sofia logo image |
| Center | - | - | **EMPTY** (no elements!) |

#### Header CSS:

```css
.header {
  height: 50px;
  width: 100%;
  background: linear-gradient(180deg, #1a5276 0%, #2980b9 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
}

.header-time {
  font-size: 24px;
  font-weight: 700;
  color: #FFFFFF;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.header-logo {
  height: 35px;
  width: auto;
}
```

⚠️ **IMPORTANT:** No status indicator/LED in header. All status feedback goes to footer message area.

---

### 3.4 AVATAR ZONE (330px)

```
┌─────────────────────────────────────────────────┐
│                                                 │
│                                                 │
│              ┌───────────────┐                  │
│              │               │                  │
│              │    AVATAR     │  Max size:       │
│              │    IMAGE      │  330 × 330px     │
│              │               │                  │
│              │   (centered)  │                  │
│              │               │                  │
│              └───────────────┘                  │
│                                                 │
│                                                 │
└─────────────────────────────────────────────────┘
Height: 330px
```

#### Avatar Area Specifications:

| Property | Value |
|----------|-------|
| Container height | 330px |
| Container width | 480px (full width) |
| Avatar max size | 330 × 330px |
| Avatar position | Centered horizontally & vertically |
| Background | Blue gradient |

#### Avatar Area CSS:

```css
.avatar-container {
  height: 330px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-top: 50px; /* Below fixed header */
  background: linear-gradient(180deg, 
    #2980b9 0%, 
    #1a5276 50%,
    #154360 100%
  );
  overflow: hidden;
}

.avatar {
  max-width: 330px;
  max-height: 330px;
  width: auto;
  height: auto;
  object-fit: contain;
  /* Animation classes will be added dynamically */
}
```

---

### 3.5 FOOTER ZONE (100px) ⭐ CRITICAL

```
┌─────────────────────────────────────────────────┐
│                                                 │
│                                                 │
│  10px  ┌────┐      300px        ┌────┐   10px  │
│        │ 🎤 │   IN CONNESSIONE  │ ▶️ │         │
│        │80px│                   │80px│         │
│        └────┘                   └────┘         │
│                                                 │
│                                                 │
└─────────────────────────────────────────────────┘
Height: 100px

Width calculation:
10 (left margin) + 80 (mic btn) + 300 (message) + 80 (start btn) + 10 (right margin) = 480px ✓
```

#### Footer Layout Grid:

| Element | Width | Position |
|---------|-------|----------|
| Left margin | 10px | - |
| Mic Button | 80px (circle) | Left side |
| Status Message | 300px | Center |
| Start/Stop Button | 80px (circle) | Right side |
| Right margin | 10px | - |
| **Total** | **480px** | - |

#### Footer CSS:

```css
.footer {
  height: 100px;
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  z-index: 100;
}
```

---

## 4. UI COMPONENTS

### 4.1 Microphone Button (Left - 80px circle)

**Purpose:** Mute/Unmute microphone during active conversation

**Location:** Footer left side, 10px from edge

#### Button States:

| State | Background | Icon | Enabled |
|-------|------------|------|---------|
| **Unmuted** | Green #4CAF50 | 🎤 | Yes |
| **Muted** | Gray #757575 | 🔇 | Yes |
| **Disabled** | Dark gray #424242 (50% opacity) | 🎤 | No |

#### Visual Reference:

```
UNMUTED (active):        MUTED:              DISABLED:
┌──────────┐            ┌──────────┐        ┌──────────┐
│          │            │          │        │          │
│    🎤    │            │    🔇    │        │    🎤    │
│          │            │          │        │          │
│  GREEN   │            │   GRAY   │        │ DK GRAY  │
└──────────┘            └──────────┘        └──────────┘
  #4CAF50                 #757575         #424242 @ 50%
```

#### Microphone Button CSS:

```css
.btn-mic {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-mic .icon {
  font-size: 32px;
  color: white;
}

/* UNMUTED state (green) */
.btn-mic.unmuted {
  background: #4CAF50;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.btn-mic.unmuted:hover {
  background: #5CBF60;
  box-shadow: 0 6px 16px rgba(76, 175, 80, 0.5);
}

.btn-mic.unmuted:active {
  transform: scale(0.95);
}

/* MUTED state (gray) */
.btn-mic.muted {
  background: #757575;
  box-shadow: 0 4px 12px rgba(117, 117, 117, 0.4);
}

.btn-mic.muted:hover {
  background: #888888;
}

/* DISABLED state */
.btn-mic.disabled {
  background: #424242;
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
  box-shadow: none;
}
```

---

### 4.2 Status Message (Center - 300px)

**Purpose:** Display current app/conversation state to user

**Location:** Footer center, between the two buttons

#### Message Specifications:

| Property | Value |
|----------|-------|
| Width | 300px |
| Font size | 16px |
| Font weight | 600 (semi-bold) |
| Color | **#AAAAAA (gray) - ALWAYS!** |
| Text align | Center |
| Text transform | Uppercase |
| Letter spacing | 1px |

⚠️ **IMPORTANT:** The message color is ALWAYS gray (#AAAAAA). It does NOT change based on state!

#### Possible Messages:

| State | Message Text |
|-------|--------------|
| Idle | "" (empty) or "TAP START" |
| Connecting | "CONNECTING" |
| Ready | "READY" |
| Listening | "LISTENING" |
| Speaking | "SPEAKING" |
| Error (mic) | "MICROPHONE ERROR" |
| Error (permission) | "PERMISSION DENIED" |
| Error (connection) | "NO CONNECTION" |
| Error (lost) | "CONNECTION LOST" |
| Error (generic) | "ERROR" |

#### Status Message CSS:

```css
.status-message {
  width: 300px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: #AAAAAA; /* ALWAYS gray! */
  text-transform: uppercase;
  letter-spacing: 1px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.3;
  padding: 0 10px;
  flex-shrink: 0;
}
```

---

### 4.3 Start/Stop Button (Right - 80px circle)

**Purpose:** Start or stop conversation with ElevenLabs

**Location:** Footer right side, 10px from edge

#### Button States:

| State | Background | Icon | Label |
|-------|------------|------|-------|
| **Start** | Purple gradient | ▶️ | Start conversation |
| **Stop** | Green gradient | 📞 | End conversation |

#### Visual Reference:

```
START (idle):           STOP (active):
┌──────────┐            ┌──────────┐
│          │            │          │
│    ▶️    │            │    📞    │
│          │            │          │
│  PURPLE  │            │  GREEN   │
│ gradient │            │ gradient │
└──────────┘            └──────────┘
#667eea→#764ba2         #4CAF50→#388E3C
```

#### Start/Stop Button CSS:

```css
.btn-conversation {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-conversation .icon {
  font-size: 32px;
  color: white;
}

/* START state (purple gradient) */
.btn-conversation.start {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-conversation.start:hover {
  background: linear-gradient(135deg, #7c8ff0 0%, #8a5bb5 100%);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.5);
}

.btn-conversation.start:active {
  transform: scale(0.95);
}

/* STOP state (green gradient) */
.btn-conversation.stop {
  background: linear-gradient(135deg, #4CAF50 0%, #388E3C 100%);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.btn-conversation.stop:hover {
  background: linear-gradient(135deg, #5CBF60 0%, #43A047 100%);
  box-shadow: 0 6px 16px rgba(76, 175, 80, 0.5);
}

.btn-conversation.stop:active {
  transform: scale(0.95);
}
```

---

## 5. APPLICATION STATES

### 5.1 State Machine

The application has **5 main states** + 2 special states:

```
                    ┌─────────────────────────────────────┐
                    │                                     │
                    ▼                                     │
              ┌──────────┐                                │
              │   IDLE   │ ◄────────────────────────────┐ │
              └────┬─────┘                              │ │
                   │ [User taps START]                  │ │
                   ▼                                    │ │
            ┌────────────┐                              │ │
            │ CONNECTING │ (1-3 seconds)                │ │
            └─────┬──────┘                              │ │
                  │ [Connected]                         │ │
                  ▼                                     │ │
              ┌───────┐                                 │ │
      ┌──────►│ READY │◄──────────────────────┐        │ │
      │       └───┬───┘                       │        │ │
      │           │ [User speaks]             │        │ │
      │           ▼                           │        │ │
      │     ┌───────────┐                     │        │ │
      │     │ LISTENING │─────────────────────┤        │ │
      │     └─────┬─────┘ [User stops]        │        │ │
      │           │ [Sofia responds]          │        │ │
      │           ▼                           │        │ │
      │     ┌──────────┐                      │        │ │
      │     │ SPEAKING │──────────────────────┘        │ │
      │     └──────────┘ [Sofia finishes]              │ │
      │                                                │ │
      │ [Error occurs]                                 │ │
      │           │                                    │ │
      │           ▼                                    │ │
      │      ┌─────────┐                               │ │
      └──────│  ERROR  │───────────────────────────────┘ │
             └─────────┘ [User taps STOP]                │
                                                         │
                    [User taps STOP from any state] ─────┘
```

### 5.2 State Definitions

#### STATE: IDLE

**When:** App just opened, no active connection

| Component | State |
|-----------|-------|
| Mic Button | **Disabled** (gray, 50% opacity) |
| Status Message | "" (empty) or "TAP START" |
| Start/Stop Button | **Start** (purple, ▶️ icon) |
| Avatar | Idle animation (slow breathing) |

---

#### STATE: CONNECTING

**When:** User tapped Start, connecting to ElevenLabs (1-3 seconds)

| Component | State |
|-----------|-------|
| Mic Button | **Disabled** (still connecting) |
| Status Message | **"CONNECTING"** |
| Start/Stop Button | **Stop** (green, 📞 icon) |
| Avatar | Connecting animation (fast pulse) |

---

#### STATE: READY

**When:** Connected to ElevenLabs, waiting for user to speak (silence)

| Component | State |
|-----------|-------|
| Mic Button | **Unmuted** (green, 🎤 icon) |
| Status Message | **"READY"** |
| Start/Stop Button | **Stop** (green, 📞 icon) |
| Avatar | Ready animation (medium pulse) |

---

#### STATE: LISTENING

**When:** User is currently speaking, Sofia is listening

| Component | State |
|-----------|-------|
| Mic Button | **Unmuted** (green, 🎤 icon) |
| Status Message | **"LISTENING"** |
| Start/Stop Button | **Stop** (green, 📞 icon) |
| Avatar | Listening animation (attentive pulse) |

---

#### STATE: SPEAKING

**When:** Sofia (AI) is responding/speaking

| Component | State |
|-----------|-------|
| Mic Button | **Unmuted** (green, 🎤 icon) |
| Status Message | **"SPEAKING"** |
| Start/Stop Button | **Stop** (green, 📞 icon) |
| Avatar | Speaking animation (pulse + **lip-sync**) |

---

#### STATE: ERROR

**When:** An error occurred (connection, microphone, etc.)

| Component | State |
|-----------|-------|
| Mic Button | **Disabled** |
| Status Message | **Error message** (see list above) |
| Start/Stop Button | **Start** (purple, ▶️ icon) |
| Avatar | Error animation (shake + sad expression) |

---

#### STATE: MUTED (overlay state)

**When:** User muted microphone during active conversation

| Component | State |
|-----------|-------|
| Mic Button | **Muted** (gray, 🔇 icon) |
| Status Message | **(unchanged - keeps current message)** |
| Start/Stop Button | **Stop** (unchanged) |
| Avatar | **(unchanged)** |

⚠️ **Note:** MUTED is an overlay state that can apply to READY, LISTENING, or SPEAKING states.

---

### 5.3 State Summary Table

| State | Mic Btn | Mic Icon | Message | Conv Btn | Conv Icon | Avatar |
|-------|---------|----------|---------|----------|-----------|--------|
| IDLE | Disabled | 🎤 | (empty) | Start | ▶️ | Breathe 4s |
| CONNECTING | Disabled | 🎤 | CONNECTING | Stop | 📞 | Pulse 1s |
| READY | Unmuted | 🎤 | READY | Stop | 📞 | Pulse 2.5s |
| LISTENING | Unmuted | 🎤 | LISTENING | Stop | 📞 | Pulse 1.5s |
| SPEAKING | Unmuted | 🎤 | SPEAKING | Stop | 📞 | Lip-sync |
| ERROR | Disabled | 🎤 | (error) | Start | ▶️ | Shake |
| MUTED | Muted | 🔇 | (current) | Stop | 📞 | (current) |

---

## 6. USER INTERACTIONS

### 6.1 Available Actions

The user has **only 2 possible actions**:

1. **Tap Start/Stop Button** (right) → Start or end conversation
2. **Tap Mic Button** (left) → Mute or unmute microphone

### 6.2 Interaction: Tap START

**Precondition:** State = IDLE

**Flow:**
```
1. User taps START button
          ↓
2. Validate microphone permission
   ├─ If denied → Show "PERMISSION DENIED" → Stay IDLE
   └─ If OK → Continue
          ↓
3. Check internet connection
   ├─ If offline → Show "NO CONNECTION" → Stay IDLE
   └─ If OK → Continue
          ↓
4. Set state = CONNECTING
   Set message = "CONNECTING"
   Change button to STOP (green, 📞)
          ↓
5. Call ElevenLabs SDK connect()
   ├─ If error → Set state = ERROR → Show error message
   └─ If success → SDK events handle state changes
```

**Code Example:**
```javascript
async function handleStartClick() {
  // 1. Check microphone permission
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => track.stop());
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      setMessage('PERMISSION DENIED');
    } else if (error.name === 'NotFoundError') {
      setMessage('MICROPHONE NOT FOUND');
    } else {
      setMessage('MICROPHONE ERROR');
    }
    return; // Stay in IDLE
  }
  
  // 2. Check internet
  if (!navigator.onLine) {
    setMessage('NO CONNECTION');
    return;
  }
  
  // 3. Update UI
  setState('connecting');
  setMessage('CONNECTING');
  setConversationButton('stop');
  
  // 4. Connect to ElevenLabs
  try {
    await conversation.startSession({
      agentId: 'YOUR_AGENT_ID'
    });
  } catch (error) {
    setState('error');
    setMessage('CONNECTION ERROR');
    setConversationButton('start');
  }
}
```

---

### 6.3 Interaction: Tap STOP

**Precondition:** State ≠ IDLE

**Flow:**
```
1. User taps STOP button
          ↓
2. Call ElevenLabs SDK disconnect/endSession()
          ↓
3. Set state = IDLE
   Set message = "" (empty)
   Change button to START (purple, ▶️)
   Disable Mic button
          ↓
4. Reset avatar to idle animation
```

**Code Example:**
```javascript
function handleStopClick() {
  // 1. Disconnect from ElevenLabs
  conversation.endSession();
  
  // 2. Reset UI
  setState('idle');
  setMessage('');
  setConversationButton('start');
  setMicButton('disabled');
  setAvatarAnimation('idle');
}
```

---

### 6.4 Interaction: Tap MUTE

**Precondition:** State = READY | LISTENING | SPEAKING, AND isMuted = false

**Flow:**
```
1. User taps MIC button (currently green 🎤)
          ↓
2. Call ElevenLabs SDK setMuted(true)
          ↓
3. Change Mic button to MUTED (gray 🔇)
   Message stays the same (no change)
          ↓
4. User is muted - Sofia can't hear them
```

**Code Example:**
```javascript
function handleMuteClick() {
  // Mute via SDK
  conversation.setMuted(true);
  
  // Update UI
  setMicButton('muted');
  setIsMuted(true);
  
  // Message does NOT change
}
```

---

### 6.5 Interaction: Tap UNMUTE

**Precondition:** State = READY | LISTENING | SPEAKING, AND isMuted = true

**Flow:**
```
1. User taps MIC button (currently gray 🔇)
          ↓
2. Call ElevenLabs SDK setMuted(false)
          ↓
3. Change Mic button to UNMUTED (green 🎤)
          ↓
4. User is unmuted - Sofia can hear them again
```

**Code Example:**
```javascript
function handleUnmuteClick() {
  // Unmute via SDK
  conversation.setMuted(false);
  
  // Update UI
  setMicButton('unmuted');
  setIsMuted(false);
}
```

---

### 6.6 Interactions NOT Supported

| Interaction | Status | Reason |
|-------------|--------|--------|
| Touch avatar | ❌ Not supported | Simplified UI |
| Swipe gestures | ❌ Not supported | Not needed |
| Keyboard input | ❌ Not supported | Voice-only app |
| Wake word | ❌ Not supported | User taps Start manually |
| Long press | ❌ Not supported | Simplified UI |

---

## 7. ELEVENLABS SDK INTEGRATION

### 7.1 SDK Setup

```javascript
import { Conversation } from '@11labs/client';

// Initialize conversation
const conversation = new Conversation();

// Configuration
const config = {
  agentId: 'YOUR_AGENT_ID', // From ElevenLabs dashboard
  // Additional config as needed
};
```

### 7.2 Starting a Session

```javascript
async function startConversation() {
  try {
    await conversation.startSession({
      agentId: config.agentId,
      // Optional: custom voice settings
    });
  } catch (error) {
    console.error('Failed to start session:', error);
    handleError(error);
  }
}
```

### 7.3 Ending a Session

```javascript
function endConversation() {
  conversation.endSession();
}
```

### 7.4 Mute/Unmute

```javascript
// Mute microphone
conversation.setMuted(true);

// Unmute microphone
conversation.setMuted(false);

// Check mute status
const isMuted = conversation.isMuted();
```

### 7.5 Event Listeners

Set up event listeners to update UI based on SDK events:

```javascript
function setupEventListeners() {
  
  // Connection events
  conversation.on('connect', () => {
    setState('ready');
    setMessage('READY');
    setMicButton('unmuted');
  });
  
  conversation.on('disconnect', () => {
    setState('idle');
    setMessage('');
    setMicButton('disabled');
    setConversationButton('start');
  });
  
  // Speaking events
  conversation.on('agent_start_speaking', () => {
    setState('speaking');
    setMessage('SPEAKING');
    startLipSync();
  });
  
  conversation.on('agent_stop_speaking', () => {
    setState('ready');
    setMessage('READY');
    stopLipSync();
  });
  
  // User speaking events (if available in SDK)
  conversation.on('user_start_speaking', () => {
    setState('listening');
    setMessage('LISTENING');
  });
  
  conversation.on('user_stop_speaking', () => {
    setState('ready');
    setMessage('READY');
  });
  
  // Error events
  conversation.on('error', (error) => {
    setState('error');
    setMessage(getErrorMessage(error));
    handleError(error);
  });
  
  // Audio events for lip-sync
  conversation.on('audio', (audioData) => {
    updateLipSync(audioData);
  });
}

function getErrorMessage(error) {
  // Map error types to user-friendly messages
  const errorMessages = {
    'microphone_error': 'MICROPHONE ERROR',
    'connection_error': 'CONNECTION ERROR',
    'permission_denied': 'PERMISSION DENIED',
    'network_error': 'NO CONNECTION',
  };
  
  return errorMessages[error.type] || 'ERROR';
}
```

### 7.6 Audio Analysis for Lip-Sync

```javascript
// Simple volume-based lip-sync
function updateLipSync(audioData) {
  const volume = analyzeVolume(audioData);
  
  if (volume > 0.2) {
    // Mouth open proportional to volume
    const openness = Math.min(volume, 1.0);
    setAvatarMouth(openness);
  } else {
    // Mouth closed
    setAvatarMouth(0);
  }
}

function analyzeVolume(audioData) {
  // Calculate RMS volume from audio data
  // Implementation depends on SDK audio format
  const rms = Math.sqrt(
    audioData.reduce((sum, val) => sum + val * val, 0) / audioData.length
  );
  return rms;
}
```

---

## 8. AVATAR ANIMATIONS

### 8.1 Animation Types

Each state has a specific avatar animation:

| State | Animation | Duration | Effect |
|-------|-----------|----------|--------|
| IDLE | Breathing | 4s cycle | scale(1.02) |
| CONNECTING | Fast pulse | 1s cycle | scale(1.04) |
| READY | Medium pulse | 2.5s cycle | scale(1.015) |
| LISTENING | Attentive pulse | 1.5s cycle | scale(1.03) |
| SPEAKING | Pulse + lip-sync | 2s cycle | scale + mouth |
| ERROR | Shake → slow breathe | 0.5s + 5s | translateX + grayscale |

### 8.2 Animation CSS

```css
/* IDLE - slow breathing */
.avatar.idle {
  animation: avatar-breathe 4s ease-in-out infinite;
}

@keyframes avatar-breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}

/* CONNECTING - fast pulse */
.avatar.connecting {
  animation: avatar-pulse-fast 1s ease-in-out infinite;
}

@keyframes avatar-pulse-fast {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}

/* READY - medium pulse */
.avatar.ready {
  animation: avatar-pulse-medium 2.5s ease-in-out infinite;
}

@keyframes avatar-pulse-medium {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.015); }
}

/* LISTENING - attentive pulse */
.avatar.listening {
  animation: avatar-pulse-attentive 1.5s ease-in-out infinite;
}

@keyframes avatar-pulse-attentive {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
}

/* SPEAKING - pulse (lip-sync handled separately) */
.avatar.speaking {
  animation: avatar-pulse-speaking 2s ease-in-out infinite;
}

@keyframes avatar-pulse-speaking {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}

/* ERROR - shake then slow breathe */
.avatar.error {
  animation: avatar-shake 0.5s ease-out;
}

.avatar.error-idle {
  animation: avatar-breathe-slow 5s ease-in-out infinite;
  filter: grayscale(0.3);
  opacity: 0.9;
}

@keyframes avatar-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}

@keyframes avatar-breathe-slow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.01); }
}
```

### 8.3 Lip-Sync Implementation

The avatar should have a mouth element that opens/closes based on audio volume:

```javascript
// Mouth states based on volume (0-1)
function setAvatarMouth(openness) {
  const mouth = document.querySelector('.avatar-mouth');
  
  if (openness === 0) {
    mouth.className = 'avatar-mouth closed';
  } else if (openness < 0.3) {
    mouth.className = 'avatar-mouth open-small';
  } else if (openness < 0.6) {
    mouth.className = 'avatar-mouth open-medium';
  } else {
    mouth.className = 'avatar-mouth open-large';
  }
}
```

```css
/* Lip-sync mouth states */
.avatar-mouth {
  transition: all 0.08s ease-out;
}

.avatar-mouth.closed {
  height: 3px;
  width: 30px;
  border-radius: 10px;
}

.avatar-mouth.open-small {
  height: 10px;
  width: 25px;
  border-radius: 50%;
}

.avatar-mouth.open-medium {
  height: 18px;
  width: 30px;
  border-radius: 50%;
}

.avatar-mouth.open-large {
  height: 25px;
  width: 35px;
  border-radius: 50%;
}
```

---

## 9. ERROR HANDLING

### 9.1 Error Types

| Error Type | Message | Recovery |
|------------|---------|----------|
| Microphone permission denied | "PERMISSION DENIED" | User must grant permission in browser settings |
| Microphone not found | "MICROPHONE NOT FOUND" | User must connect microphone |
| No internet | "NO CONNECTION" | User must restore internet |
| Connection failed | "CONNECTION ERROR" | User can tap Start to retry |
| Connection lost | "CONNECTION LOST" | SDK may auto-reconnect, or user taps Start |
| Generic error | "ERROR" | User can tap Start to retry |

### 9.2 Pre-Connection Validation

Always validate BEFORE attempting to connect:

```javascript
async function validateBeforeStart() {
  // Check 1: Internet connection
  if (!navigator.onLine) {
    setMessage('NO CONNECTION');
    return false;
  }
  
  // Check 2: Microphone permission
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => track.stop());
    return true;
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      setMessage('PERMISSION DENIED');
    } else if (error.name === 'NotFoundError') {
      setMessage('MICROPHONE NOT FOUND');
    } else {
      setMessage('MICROPHONE ERROR');
    }
    return false;
  }
}
```

### 9.3 Runtime Error Handling

```javascript
conversation.on('error', (error) => {
  console.error('ElevenLabs error:', error);
  
  // Update UI
  setState('error');
  setMessage(getErrorMessage(error));
  
  // Reset to idle state after showing error
  setTimeout(() => {
    if (getState() === 'error') {
      handleStopClick();
    }
  }, 3000);
});
```

---

## 10. COLOR PALETTE & STYLING

### 10.1 Complete Color Reference

| Element | Color | Hex Code |
|---------|-------|----------|
| Header background | Blue gradient | #1a5276 → #2980b9 |
| Avatar background | Blue gradient | #2980b9 → #1a5276 → #154360 |
| Footer background | Black | #000000 |
| Header text (time) | White | #FFFFFF |
| Status message | Gray | #AAAAAA |
| Button Start | Purple gradient | #667eea → #764ba2 |
| Button Stop | Green gradient | #4CAF50 → #388E3C |
| Button Mic (unmuted) | Green solid | #4CAF50 |
| Button Mic (muted) | Gray solid | #757575 |
| Button (disabled) | Dark gray | #424242 |
| Button text/icons | White | #FFFFFF |
| Box shadows | Black with opacity | rgba(0,0,0,0.x) |

### 10.2 Typography

| Element | Font Size | Font Weight | Color |
|---------|-----------|-------------|-------|
| Time (header) | 24px | 700 (bold) | #FFFFFF |
| Status message | 16px | 600 (semi-bold) | #AAAAAA |
| Button icons | 32px | - | #FFFFFF |

**Font Family:**
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
             'Helvetica Neue', Arial, sans-serif;
```

### 10.3 Gradients

**Header:**
```css
background: linear-gradient(180deg, #1a5276 0%, #2980b9 100%);
```

**Avatar Container:**
```css
background: linear-gradient(180deg, 
  #2980b9 0%, 
  #1a5276 50%,
  #154360 100%
);
```

**Button Start:**
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Button Stop:**
```css
background: linear-gradient(135deg, #4CAF50 0%, #388E3C 100%);
```

---

## 11. COMPONENT ARCHITECTURE

### 11.1 React Component Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   ├── Avatar/
│   │   ├── Avatar.jsx
│   │   └── Avatar.css
│   ├── Footer/
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── MicButton/
│   │   ├── MicButton.jsx
│   │   └── MicButton.css
│   ├── ConversationButton/
│   │   ├── ConversationButton.jsx
│   │   └── ConversationButton.css
│   └── StatusMessage/
│       ├── StatusMessage.jsx
│       └── StatusMessage.css
├── hooks/
│   ├── useElevenLabs.js
│   ├── useAppState.js
│   └── useLipSync.js
├── utils/
│   ├── audioUtils.js
│   └── errorUtils.js
├── App.jsx
├── App.css
└── index.jsx
```

### 11.2 Component Props & State

#### App.jsx (Main Container)
```jsx
function App() {
  const [appState, setAppState] = useState('idle');
  const [message, setMessage] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  
  const { conversation, startSession, endSession } = useElevenLabs();
  
  return (
    <div className="app">
      <Header />
      <Avatar state={appState} />
      <Footer
        appState={appState}
        message={message}
        isMuted={isMuted}
        onStartClick={handleStart}
        onStopClick={handleStop}
        onMuteToggle={handleMuteToggle}
      />
    </div>
  );
}
```

#### Header.jsx
```jsx
function Header() {
  const [time, setTime] = useState('');
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <header className="header">
      <span className="header-time">{time}</span>
      <img src="/logo.png" alt="Sofia" className="header-logo" />
    </header>
  );
}
```

#### Avatar.jsx
```jsx
function Avatar({ state }) {
  const avatarClass = `avatar ${state}`;
  
  return (
    <div className="avatar-container">
      <div className={avatarClass}>
        {/* Avatar image/SVG/component */}
        <img src="/avatar.png" alt="Sofia" />
        {/* Mouth element for lip-sync */}
        <div className="avatar-mouth closed" />
      </div>
    </div>
  );
}
```

#### Footer.jsx
```jsx
function Footer({ appState, message, isMuted, onStartClick, onStopClick, onMuteToggle }) {
  const isIdle = appState === 'idle' || appState === 'error';
  const micDisabled = appState === 'idle' || appState === 'connecting' || appState === 'error';
  
  return (
    <footer className="footer">
      <MicButton 
        isMuted={isMuted}
        disabled={micDisabled}
        onClick={onMuteToggle}
      />
      <StatusMessage text={message} />
      <ConversationButton
        isActive={!isIdle}
        onClick={isIdle ? onStartClick : onStopClick}
      />
    </footer>
  );
}
```

### 11.3 Custom Hook: useElevenLabs

```jsx
import { useState, useCallback, useEffect } from 'react';
import { Conversation } from '@11labs/client';

export function useElevenLabs(agentId) {
  const [conversation] = useState(() => new Conversation());
  const [isConnected, setIsConnected] = useState(false);
  
  useEffect(() => {
    // Setup event listeners
    conversation.on('connect', () => setIsConnected(true));
    conversation.on('disconnect', () => setIsConnected(false));
    
    return () => {
      conversation.endSession();
    };
  }, [conversation]);
  
  const startSession = useCallback(async () => {
    await conversation.startSession({ agentId });
  }, [conversation, agentId]);
  
  const endSession = useCallback(() => {
    conversation.endSession();
  }, [conversation]);
  
  const setMuted = useCallback((muted) => {
    conversation.setMuted(muted);
  }, [conversation]);
  
  return {
    conversation,
    isConnected,
    startSession,
    endSession,
    setMuted
  };
}
```

---

## 12. IMPLEMENTATION CHECKLIST

### 12.1 Layout
- [ ] Create 480x480px container
- [ ] Implement Header (50px) with time and logo
- [ ] Implement Avatar container (330px) with centering
- [ ] Implement Footer (100px) with correct spacing
- [ ] Position mic button (80px, 10px from left)
- [ ] Position status message (300px, centered)
- [ ] Position conversation button (80px, 10px from right)

### 12.2 Components
- [ ] Header component with live time
- [ ] Avatar component with animation classes
- [ ] MicButton with 3 states (unmuted, muted, disabled)
- [ ] StatusMessage with gray text
- [ ] ConversationButton with 2 states (start, stop)

### 12.3 Styling
- [ ] Apply all colors from palette
- [ ] Implement gradients (header, avatar bg, buttons)
- [ ] Add button hover/active states
- [ ] Implement avatar animations (breathe, pulse, shake)
- [ ] Add lip-sync mouth states

### 12.4 State Management
- [ ] Implement 5 main states
- [ ] Handle MUTED overlay state
- [ ] Handle ERROR state
- [ ] Implement state transitions

### 12.5 Interactions
- [ ] Start button click handler
- [ ] Stop button click handler  
- [ ] Mute toggle handler
- [ ] Pre-connection validation

### 12.6 ElevenLabs Integration
- [ ] Initialize SDK
- [ ] Setup event listeners
- [ ] Implement startSession
- [ ] Implement endSession
- [ ] Implement mute/unmute
- [ ] Implement audio analysis for lip-sync

### 12.7 Error Handling
- [ ] Microphone permission check
- [ ] Internet connection check
- [ ] Connection error handling
- [ ] Runtime error handling
- [ ] Error message display

### 12.8 Testing
- [ ] Test all state transitions
- [ ] Test microphone functionality
- [ ] Test mute/unmute
- [ ] Test error scenarios
- [ ] Test on NS Panel Pro device

---

## APPENDIX A: Full CSS Reference

```css
/* ===== GLOBAL STYLES ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  width: 480px;
  height: 480px;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
               'Helvetica Neue', Arial, sans-serif;
}

.app {
  width: 480px;
  height: 480px;
  position: relative;
  overflow: hidden;
}

/* ===== HEADER ===== */
.header {
  height: 50px;
  width: 100%;
  background: linear-gradient(180deg, #1a5276 0%, #2980b9 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
}

.header-time {
  font-size: 24px;
  font-weight: 700;
  color: #FFFFFF;
}

.header-logo {
  height: 35px;
  width: auto;
}

/* ===== AVATAR CONTAINER ===== */
.avatar-container {
  height: 330px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-top: 50px;
  background: linear-gradient(180deg, 
    #2980b9 0%, 
    #1a5276 50%,
    #154360 100%
  );
  overflow: hidden;
}

.avatar {
  max-width: 330px;
  max-height: 330px;
  width: auto;
  height: auto;
  object-fit: contain;
  position: relative;
}

/* Avatar animations */
.avatar.idle {
  animation: avatar-breathe 4s ease-in-out infinite;
}

.avatar.connecting {
  animation: avatar-pulse-fast 1s ease-in-out infinite;
}

.avatar.ready {
  animation: avatar-pulse-medium 2.5s ease-in-out infinite;
}

.avatar.listening {
  animation: avatar-pulse-attentive 1.5s ease-in-out infinite;
}

.avatar.speaking {
  animation: avatar-pulse-speaking 2s ease-in-out infinite;
}

.avatar.error {
  animation: avatar-shake 0.5s ease-out;
  filter: grayscale(0.3);
  opacity: 0.9;
}

@keyframes avatar-breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}

@keyframes avatar-pulse-fast {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}

@keyframes avatar-pulse-medium {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.015); }
}

@keyframes avatar-pulse-attentive {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
}

@keyframes avatar-pulse-speaking {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}

@keyframes avatar-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}

/* ===== FOOTER ===== */
.footer {
  height: 100px;
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  z-index: 100;
}

/* ===== MIC BUTTON ===== */
.btn-mic {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-mic .icon {
  font-size: 32px;
  color: white;
}

.btn-mic.unmuted {
  background: #4CAF50;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.btn-mic.unmuted:hover {
  background: #5CBF60;
  box-shadow: 0 6px 16px rgba(76, 175, 80, 0.5);
}

.btn-mic.unmuted:active {
  transform: scale(0.95);
}

.btn-mic.muted {
  background: #757575;
  box-shadow: 0 4px 12px rgba(117, 117, 117, 0.4);
}

.btn-mic.muted:hover {
  background: #888888;
}

.btn-mic.disabled {
  background: #424242;
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
  box-shadow: none;
}

/* ===== STATUS MESSAGE ===== */
.status-message {
  width: 300px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: #AAAAAA;
  text-transform: uppercase;
  letter-spacing: 1px;
  line-height: 1.3;
  padding: 0 10px;
  flex-shrink: 0;
}

/* ===== CONVERSATION BUTTON ===== */
.btn-conversation {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-conversation .icon {
  font-size: 32px;
  color: white;
}

.btn-conversation.start {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-conversation.start:hover {
  background: linear-gradient(135deg, #7c8ff0 0%, #8a5bb5 100%);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.5);
}

.btn-conversation.start:active {
  transform: scale(0.95);
}

.btn-conversation.stop {
  background: linear-gradient(135deg, #4CAF50 0%, #388E3C 100%);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
}

.btn-conversation.stop:hover {
  background: linear-gradient(135deg, #5CBF60 0%, #43A047 100%);
  box-shadow: 0 6px 16px rgba(76, 175, 80, 0.5);
}

.btn-conversation.stop:active {
  transform: scale(0.95);
}

/* ===== LIP SYNC MOUTH ===== */
.avatar-mouth {
  transition: all 0.08s ease-out;
  background: #333;
  position: absolute;
  bottom: 30%;
  left: 50%;
  transform: translateX(-50%);
}

.avatar-mouth.closed {
  height: 3px;
  width: 30px;
  border-radius: 10px;
}

.avatar-mouth.open-small {
  height: 10px;
  width: 25px;
  border-radius: 50%;
}

.avatar-mouth.open-medium {
  height: 18px;
  width: 30px;
  border-radius: 50%;
}

.avatar-mouth.open-large {
  height: 25px;
  width: 35px;
  border-radius: 50%;
}
```

---

## APPENDIX B: Quick Visual Reference

```
┌─────────────────────────────────────────────────┐
│ SOFIA WEB APP v2 - 480×480px                    │
├─────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────┐ │
│ │ HEADER (50px)                               │ │
│ │ 09:02                              [SoFIA]  │ │
│ └─────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────┐ │
│ │                                             │ │
│ │                                             │ │
│ │              AVATAR AREA                    │ │
│ │               (330px)                       │ │
│ │                                             │ │
│ │            ┌───────────┐                    │ │
│ │            │   👩‍💼   │                    │ │
│ │            │  AVATAR   │                    │ │
│ │            └───────────┘                    │ │
│ │                                             │ │
│ │                                             │ │
│ └─────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────┐ │
│ │ FOOTER (100px)                              │ │
│ │                                             │ │
│ │  ┌────┐                          ┌────┐     │ │
│ │  │ 🎤 │     STATUS MESSAGE       │ ▶️ │     │ │
│ │  │80px│        (300px)           │80px│     │ │
│ │  └────┘                          └────┘     │ │
│ │  10px                              10px     │ │
│ └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

---

**END OF DOCUMENT**

*Document Version: 1.0*  
*Last Updated: November 24, 2025*  
*Author: Sofia Project Team*
