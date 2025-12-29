import './ConversationButton.css'

function ConversationButton({ isActive, onClick }) {
  const buttonClass = isActive ? 'btn-conversation stop' : 'btn-conversation start'
  const icon = isActive ? '📞' : '▶️'
  const label = isActive ? 'Stop conversation' : 'Start conversation'

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      aria-label={label}
    >
      <span className="icon">{icon}</span>
    </button>
  )
}

export default ConversationButton

