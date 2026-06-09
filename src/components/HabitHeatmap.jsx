import { useState, useEffect } from 'react'
import api from '../api'

const RANGES = [
  { label: '7 days', value: 7 },
  { label: '30 days', value: 30 },
  { label: '90 days', value: 90 }
]

function HabitHeatmap({ habit }) {
  const [completedDates, setCompletedDates] = useState([])
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState(90)

  useEffect(() => {
    fetchCompletions()
  }, [habit.habit_id])

  const fetchCompletions = async () => {
    try {
      const res = await api.get(`/habits/${habit.habit_id}/completions`)
      setCompletedDates(res.data.dates)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getDays = () => {
    const days = []
    for (let i = range - 1; i >= 0; i--) {
      const date = new Date()
      date.setHours(0, 0, 0, 0)
      date.setDate(date.getDate() - i)
      days.push(date.toISOString().split('T')[0])
    }
    return days
  }

  const days = getDays()
  const columns = range === 7 ? 7 : range === 30 ? 10 : 30
  const completionsInRange = completedDates.filter(d => days.includes(d)).length

  if (loading) return <p style={styles.loading}>Loading heatmap...</p>

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={{
          ...styles.colorDot,
          backgroundColor: habit.color
        }} />
        <span style={styles.habitName}>{habit.name}</span>
        <span style={styles.completionCount}>
          {completionsInRange} completions in {range} days
        </span>
      </div>

      <div style={styles.toggleRow}>
        {RANGES.map(r => (
          <button
            key={r.value}
            onClick={() => setRange(r.value)}
            style={{
              ...styles.toggleBtn,
              backgroundColor: range === r.value ? '#1D9E75' : 'transparent',
              color: range === r.value ? 'white' : '#888',
              border: range === r.value ? '1px solid #1D9E75' : '1px solid #ddd'
            }}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div style={{
        ...styles.grid,
        gridTemplateColumns: `repeat(${columns}, 1fr)`
      }}>
        {days.map(day => {
          const isCompleted = completedDates.includes(day)
          const isToday = day === new Date().toISOString().split('T')[0]

          return (
            <div
              key={day}
              title={day}
              style={{
                ...styles.square,
                backgroundColor: isCompleted ? habit.color : '#eee',
                opacity: isCompleted ? 1 : 0.5,
                outline: isToday ? '2px solid #333' : 'none',
                outlineOffset: '1px'
              }}
            />
          )
        })}
      </div>

      <div style={styles.legend}>
        <span style={styles.legendText}>{range} days ago</span>
        <span style={styles.legendText}>today</span>
      </div>
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '1.25rem',
    marginBottom: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '1rem'
  },
  colorDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    flexShrink: 0
  },
  habitName: {
    fontSize: '14px',
    fontWeight: '500',
    flex: 1
  },
  completionCount: {
    fontSize: '12px',
    color: '#aaa'
  },
  toggleRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '1rem'
  },
  toggleBtn: {
    padding: '5px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.15s'
  },
  grid: {
    display: 'grid',
    gap: '3px'
  },
  square: {
    aspectRatio: '1',
    borderRadius: '2px',
    cursor: 'default',
    transition: 'opacity 0.15s'
  },
  legend: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '6px'
  },
  legendText: {
    fontSize: '11px',
    color: '#bbb'
  },
  loading: {
    fontSize: '13px',
    color: '#aaa',
    padding: '1rem'
  }
}

export default HabitHeatmap