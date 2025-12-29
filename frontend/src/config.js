// Configuration file for SOFIA Web App

// ElevenLabs Agent ID
export const ELEVENLABS_AGENT_ID = import.meta.env.VITE_ELEVENLABS_AGENT_ID || 'agent_4101kararvdwft2t8hj508edrwk2'

// Customer ID - Set this per customer for N8N routing
// This will be passed to ElevenLabs and forwarded to your webhook
export const CUSTOMER_ID = import.meta.env.VITE_CUSTOMER_ID || 'default'

// Proxy server URL
export const PROXY_URL = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001'

// App configuration
export const APP_CONFIG = {
  // Screen dimensions (NS Panel Pro)
  width: 480,
  height: 480,
  
  // Connection timeout (ms)
  connectionTimeout: 5000,
  
  // Audio analysis settings
  audioAnalysis: {
    fftSize: 256,
    smoothingTimeConstant: 0.8,
    minVolumeThreshold: 0.1
  }
}
