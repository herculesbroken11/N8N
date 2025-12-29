import { useState, useCallback, useEffect, useRef } from 'react'
import { Conversation } from '@11labs/client'

const PROXY_URL = import.meta.env.VITE_PROXY_URL || 'http://localhost:3001'

/**
 * ElevenLabs Conversational AI Hook
 * 
 * @param {string} agentId - ElevenLabs Agent ID
 * @param {string} customerId - Customer ID for N8N routing/conversation tracking
 * @param {function} onStateChange - Callback for state changes
 */
export function useElevenLabs(agentId, customerId, onStateChange) {
  const [isConnected, setIsConnected] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const conversationRef = useRef(null)
  const audioContextRef = useRef(null)
  const analyserRef = useRef(null)
  
  // Track if avatar is speaking to prevent listening loop
  const avatarSpeakingRef = useRef(false)

  useEffect(() => {
    // Initialize audio context for lip-sync analysis
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      audioContextRef.current = new AudioContext()
      analyserRef.current = audioContextRef.current.createAnalyser()
      analyserRef.current.fftSize = 256
    } catch (error) {
      console.warn('AudioContext not supported:', error)
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  /**
   * Get signed URL from proxy server
   */
  const getSignedUrl = async () => {
    const response = await fetch(`${PROXY_URL}/api/elevenlabs/signed-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentId, customerId }),
    })
    
    if (!response.ok) {
      throw new Error('Failed to get signed URL')
    }
    
    const data = await response.json()
    return data.signedUrl
  }

  const startSession = useCallback(async () => {
    try {
      // Get signed URL from proxy (keeps API key secure)
      const signedUrl = await getSignedUrl()
      console.log('Obtained signed URL:', signedUrl?.substring(0, 100) + '...')
      
      // Start conversation with ElevenLabs
      const conversation = await Conversation.startSession({
        signedUrl,
        
        // Pass customerId as dynamic variable for N8N
        dynamicVariables: {
          customer_id: customerId || 'default',
        },
        
        onConnect: () => {
          console.log('Connected to ElevenLabs')
          setIsConnected(true)
          onStateChange?.('ready', 'READY')
        },
        
        onDisconnect: () => {
          console.log('Disconnected from ElevenLabs')
          setIsConnected(false)
          setIsSpeaking(false)
          avatarSpeakingRef.current = false
          onStateChange?.('idle', 'IDLE')
        },
        
        onError: (error) => {
          console.error('ElevenLabs error:', error)
          console.error('Error details:', {
            type: error?.type,
            message: error?.message,
            target: error?.target,
            code: error?.code
          })
          onStateChange?.('error', error?.message || 'Connection error')
        },
        
        onModeChange: ({ mode }) => {
          // CRITICAL: Prevent audio loop
          // When avatar is speaking, we must not listen to ourselves
          if (mode === 'speaking') {
            avatarSpeakingRef.current = true
            setIsSpeaking(true)
            onStateChange?.('speaking', 'SPEAKING')
          } else if (mode === 'listening') {
            avatarSpeakingRef.current = false
            setIsSpeaking(false)
            onStateChange?.('listening', 'LISTENING')
          } else {
            avatarSpeakingRef.current = false
            setIsSpeaking(false)
            onStateChange?.('ready', 'READY')
          }
        },
        
        // Audio output volume callback for lip-sync
        onVolumeUpdate: ({ volume }) => {
          // Only report volume when avatar is speaking (for lip-sync)
          if (avatarSpeakingRef.current && onStateChange) {
            onStateChange?.('volumeUpdate', volume)
          }
        },
      })

      conversationRef.current = conversation
      
    } catch (error) {
      console.error('Failed to start session:', error)
      console.error('Error details:', {
        message: error?.message,
        stack: error?.stack,
        name: error?.name
      })
      onStateChange?.('error', error?.message || 'Failed to start session')
      throw error
    }
  }, [agentId, customerId, onStateChange])

  const endSession = useCallback(async () => {
    if (conversationRef.current) {
      await conversationRef.current.endSession()
      conversationRef.current = null
    }
    setIsConnected(false)
    setIsMuted(false)
    setIsSpeaking(false)
    avatarSpeakingRef.current = false
  }, [])

  const setMuted = useCallback((muted) => {
    if (conversationRef.current) {
      conversationRef.current.setVolume({ volume: muted ? 0 : 1 })
    }
    setIsMuted(muted)
  }, [])

  const getAudioLevel = useCallback(() => {
    if (!analyserRef.current) return 0

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
    analyserRef.current.getByteFrequencyData(dataArray)
    
    const average = dataArray.reduce((a, b) => a + b) / dataArray.length
    return Math.min(average / 255, 1.0)
  }, [])

  return {
    isConnected,
    isMuted,
    isSpeaking,
    startSession,
    endSession,
    setMuted,
    getAudioLevel,
  }
}
