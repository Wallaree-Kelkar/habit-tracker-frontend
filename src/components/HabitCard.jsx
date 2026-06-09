import { useState } from 'react'
import api from '../api'

function HabitCard({ habit, onDelete, onComplete, onToggleHeatmap }) {
  const [completing, setCompleting] = useState(false)

  const handleComplete = async () => {
    setCompleting(true)
    await onComplete(habit.habit_id)
    setCompleting(false)
  }

  return (
    <div style={styles.card}>
      <div style={styles.left}>
        <div style={{
          ...styles.colorDot,
          backgroundColor: habit.color
        }} />
        <div>
          <h3 style={styles.name}>{habit.name}</h3>
          <p style={styles.frequency}>{habit.frequency}</p>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.streakBadge}>
          <span style={styles.streakFlame}>🔥</span>
          <span style={styles.streakNum}>{habit.currentStreak || 0}</span>
        </div>

        {habit.completed_today ? (
          <button style={{...styles.doneBtn, ...styles.doneBtnCompleted}} disabled>
            ✓ Done
          </button>
        ) : (
          <button
            style={completing ? {...styles.doneBtn, opacity: 0.7} : styles.doneBtn}
            onClick={handleComplete}
            disabled={completing}
          >
            {completing ? '...' : 'Mark done'}
          </button>
        )}

        <button
        style={styles.heatmapBtn}
        onClick={() => onToggleHeatmap(habit.habit_id)}
        >
        Activity
        </button>

        <button
          style={styles.deleteBtn}
          onClick={() => onDelete(habit.habit_id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '1rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  colorDot: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    flexShrink: 0
  },
  name: {
    fontSize: '15px',
    fontWeight: '500',
    marginBottom: '2px'
  },
  frequency: {
    fontSize: '12px',
    color: '#aaa',
    textTransform: 'capitalize'
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  streakBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#fff8f0',
    padding: '4px 10px',
    borderRadius: '20px',
    border: '1px solid #fde8c8'
  },
  streakFlame: {
    fontSize: '14px'
  },
  streakNum: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e67e22'
  },
  doneBtn: {
    padding: '6px 14px',
    backgroundColor: '#1D9E75',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    cursor: 'pointer'
  },
  doneBtnCompleted: {
    backgroundColor: '#e8f8f2',
    color: '#1D9E75',
    cursor: 'default'
  },
  heatmapBtn: {
  padding: '5px 12px',
  backgroundColor: 'transparent',
  border: '1px solid #eee',
  borderRadius: '6px',
  fontSize: '12px',
  color: '#555',
  cursor: 'pointer'
  },
  deleteBtn: {
    padding: '5px 12px',
    backgroundColor: 'transparent',
    border: '1px solid #eee',
    borderRadius: '6px',
    fontSize: '12px',
    color: '#e74c3c',
    cursor: 'pointer'
  }
}

export default HabitCard