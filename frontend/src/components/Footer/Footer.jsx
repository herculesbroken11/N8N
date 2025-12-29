import MicButton from '../MicButton/MicButton'
import StatusMessage from '../StatusMessage/StatusMessage'
import ConversationButton from '../ConversationButton/ConversationButton'
import './Footer.css'

function Footer({ 
  appState, 
  message, 
  isMuted, 
  onStartClick, 
  onStopClick, 
  onMuteToggle 
}) {
  const isIdle = appState === 'idle' || appState === 'error'
  const micDisabled = appState === 'idle' || appState === 'connecting' || appState === 'error'
  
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
  )
}

export default Footer

