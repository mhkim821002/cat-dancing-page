import { useState } from 'react'
import catSvg from '../assets/images/cat.svg'
import './DancingCat.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  return (
    <div className="dancing-cat-container">
      <div className="dancing-stage">
        <img
          src={catSvg}
          alt="Dancing Cat"
          className={`cat ${isAnimating ? 'dancing' : ''}`}
        />
      </div>

      <div className="controls">
        <button onClick={toggleAnimation} className="dance-button">
          {isAnimating ? '🛑 Stop Dancing' : '💃 Start Dancing'}
        </button>
      </div>

      <div className="title">
        <h1>🐱 Dancing Cat 🐱</h1>
        <p>Click the button to make the cat dance!</p>
      </div>
    </div>
  )
}

export default DancingCat