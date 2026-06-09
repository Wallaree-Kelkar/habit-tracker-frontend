import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'

const MILESTONES = [3, 7, 14, 30]

function StreakCelebration({ streak, habitName, onClose }) {
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#1D9E75', '#7F77DD', '#FF69B4', '#EF9F27']
    })

    let start = 0
    const end = streak
    const duration = 800
    const stepTime = Math.floor(duration / end)

    const counter = setInterval(() => {
      start++
      setDisplayed(start)
      if (start >= end) clearInterval(counter)
    }, stepTime)

    return () => clearInterval(counter)
  }, [streak])

  const getMessage = (streak) => {
    if (streak >= 30) return "30 days?! You're an absolute legend."
    if (streak >= 14) return "Two weeks straight. That's real discipline."
    if (streak >= 7)  return "A full week! You're on fire."
    return "3 days in a row! The habit is forming."
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.flame}>🔥</div>
        <div style={styles.streakNum}>{displayed}</div>
        <p style={styles.streakLabel}>day streak</p>
        <h2 style={styles.habitName}>{habitName}</h2>
        <p style={styles.message}>{getMessage(streak)}</p>
        <button style={styles.btn} onClick={onClose}>
          Keep it up! 💪
        </button>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2.5rem 2rem',
    textAlign: 'center',
    maxWidth: '340px',
    width: '90%',
    animation: 'popIn 0.3s ease'
  },
  flame: {
    fontSize: '56px',
    display: 'block',
    marginBottom: '8px',
    animation: 'pulse 0.8s infinite alternate'
  },
  streakNum: {
    fontSize: '72px',
    fontWeight: '700',
    color: '#e67e22',
    lineHeight: 1,
    marginBottom: '4px'
  },
  streakLabel: {
    fontSize: '16px',
    color: '#aaa',
    marginBottom: '1rem'
  },
  habitName: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#333'
  },
  message: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '1.5rem',
    lineHeight: '1.5'
  },
  btn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#1D9E75',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    cursor: 'pointer',
    fontWeight: '500'
  }
}

export default StreakCelebration