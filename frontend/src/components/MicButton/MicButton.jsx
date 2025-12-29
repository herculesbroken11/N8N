import './MicButton.css'

function MicButton({ isMuted, disabled, onClick }) {
  const getButtonClass = () => {
    if (disabled) return 'btn-mic disabled'
    if (isMuted) return 'btn-mic muted'
    return 'btn-mic unmuted'
  }

  const getIcon = () => {
    return isMuted ? '🔇' : '🎤'
  }

  return (
    <button
      className={getButtonClass()}
      onClick={onClick}
      disabled={disabled}
      aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
    >
      <span className="icon">{getIcon()}</span>
    </button>
  )
}

export default MicButton

