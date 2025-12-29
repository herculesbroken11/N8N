import { useState, useEffect, useCallback, useRef } from 'react'
import Header from './components/Header/Header'
import Avatar from './components/Avatar/Avatar'
import Footer from './components/Footer/Footer'
import { useElevenLabs } from './hooks/useElevenLabs'
import { validateBeforeStart, getErrorMessage } from './utils/errorUtils'
import { ELEVENLABS_AGENT_ID, CUSTOMER_ID } from './config'
import './App.css'

function App() {
  const [appState, setAppState] = useState('idle')
  const [message, setMessage] = useState('')
  const [isMuted, setIsMuted] = useState(false)
  const [mouthOpenness, setMouthOpenness] = useState(0)
  const errorTimeoutRef = useRef(null)
  const audioLevelIntervalRef = useRef(null)

  const handleStateChange = useCallback((newState, newMessage) => {
    // Handle volume updates for lip-sync
    if (newState === 'volumeUpdate') {
      setMouthOpenness(newMessage) // newMessage is the volume value here
      return
    }
    
    setAppState(newState)
    setMessage(newMessage)
  }, [])

  const { 
    isConnected, 
    isSpeaking,
    startSession, 
    endSession, 
    setMuted,
    getAudioLevel
  } = useElevenLabs(ELEVENLABS_AGENT_ID, CUSTOMER_ID, handleStateChange)

  const handleStopClick = useCallback(() => {
    endSession()
    setAppState('idle')
    setMessage('')
    setIsMuted(false)
    setMouthOpenness(0)
  }, [endSession])

  // Handle error state timeout
  useEffect(() => {
    if (appState === 'error') {
      // Auto-reset to idle after 3 seconds
      errorTimeoutRef.current = setTimeout(() => {
        handleStopClick()
      }, 3000)
    }

    return () => {
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current)
      }
    }
  }, [appState, handleStopClick])

  // Handle error state animation transition
  useEffect(() => {
    if (appState === 'error') {
      // After shake animation, switch to error-idle
      const timer = setTimeout(() => {
        const avatar = document.querySelector('.avatar.error')
        if (avatar) {
          avatar.classList.remove('error')
          avatar.classList.add('error-idle')
        }
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [appState])

  // Update appState when isSpeaking changes from the hook
  useEffect(() => {
    if (isSpeaking && appState !== 'speaking') {
      setAppState('speaking')
      setMessage('SPEAKING')
    } else if (!isSpeaking && appState === 'speaking') {
      setAppState('ready')
      setMessage('READY')
    }
  }, [isSpeaking, appState])

  const handleStartClick = useCallback(async () => {
    // Validate before starting
    const validation = await validateBeforeStart()
    if (!validation.valid) {
      setAppState('error')
      setMessage(validation.message)
      return
    }

    // Update UI to connecting state
    setAppState('connecting')
    setMessage('CONNECTING')

    try {
      await startSession()
      // State will be updated by handleStateChange callback
    } catch (error) {
      setAppState('error')
      setMessage(getErrorMessage(error))
    }
  }, [startSession])

  const handleMuteToggle = useCallback(() => {
    if (appState === 'idle' || appState === 'connecting' || appState === 'error') {
      return
    }

    const newMutedState = !isMuted
    setIsMuted(newMutedState)
    setMuted(newMutedState)
    // Message stays the same when muting/unmuting
  }, [isMuted, appState, setMuted])


  return (
    <div className="app">
      <Header />
      <Avatar state={appState} mouthOpenness={mouthOpenness} />
      <Footer
        appState={appState}
        message={message}
        isMuted={isMuted}
        onStartClick={handleStartClick}
        onStopClick={handleStopClick}
        onMuteToggle={handleMuteToggle}
      />
    </div>
  )
}

export default App

