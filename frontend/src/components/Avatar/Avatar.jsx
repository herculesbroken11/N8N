import './Avatar.css'

function Avatar({ state, mouthOpenness = 0 }) {
  const avatarClass = `avatar ${state}`
  
  // Determine mouth class based on openness
  let mouthClass = 'closed'
  if (mouthOpenness > 0.6) {
    mouthClass = 'open-large'
  } else if (mouthOpenness > 0.3) {
    mouthClass = 'open-medium'
  } else if (mouthOpenness > 0) {
    mouthClass = 'open-small'
  }

  return (
    <div className="avatar-container">
      <div className={avatarClass}>
        <div className="avatar-image">
          <img 
            src="/avatar.png" 
            alt="Sofia Avatar" 
            className="avatar-img"
          />
        </div>
      </div>
    </div>
  )
}

export default Avatar

