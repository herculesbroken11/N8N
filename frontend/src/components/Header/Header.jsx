import { useState, useEffect } from 'react'
import './Header.css'

function Header() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-GB', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false
      }))
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header className="header">
      <span className="header-time">{time}</span>
      <div className="header-logo">SOFIA</div>
    </header>
  )
}

export default Header

