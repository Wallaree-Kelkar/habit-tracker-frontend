import { useState } from 'react'

const COLORS = [
  '#1D9E75', '#7F77DD', '#FF69B4',
  '#378ADD', '#EF9F27', '#E24B4A',
  '#639922', '#D4537E'
]

function AddHabitForm({ onAdd }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('#1D9E75')
  const [frequency, setFrequency] = useState('daily')
  const [targetDays, setTargetDays] = useState(1)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    await onAdd({ name, color, frequency, target_days_per_week: targetDays })
    setName('')
    setColor('#1D9E75')
    setFrequency('daily')
    setTargetDays(1)
    setLoading(false)
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Add a new habit</h3>
      <form onSubmit={handleSubmit}>

        <div style={styles.field}>
          <label style={styles.label}>Habit name</label>
          <input
            style={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Solve DSA problem"
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Colour</label>
          <div style={styles.colorRow}>
            {COLORS.map(c => (
              <div
                key={c}
                onClick={() => setColor(c)}
                style={{
                  ...styles.colorOption,
                  backgroundColor: c,
                  border: color === c ? '3px solid #333' : '3px solid transparent'
                }}
              />
            ))}
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Frequency</label>
          <select
            style={styles.input}
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>

        {frequency === 'weekly' && (
          <div style={styles.field}>
            <label style={styles.label}>Target days per week</label>
            <input
              style={styles.input}
              type="number"
              min="1"
              max="7"
              value={targetDays}
              onChange={(e) => setTargetDays(Number(e.target.value))}
            />
          </div>
        )}

        <button
          style={loading ? {...styles.button, opacity: 0.7} : styles.button}
          type="submit"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add habit'}
        </button>
      </form>
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '2rem',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
  },
  title: {
    fontSize: '16px',
    fontWeight: '500',
    marginBottom: '1rem'
  },
  field: {
    marginBottom: '1rem'
  },
  label: {
    display: 'block',
    fontSize: '13px',
    color: '#555',
    marginBottom: '6px'
  },
  input: {
    width: '100%',
    padding: '9px 12px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '14px',
    boxSizing: 'border-box',
    outline: 'none'
  },
  colorRow: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  colorOption: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    cursor: 'pointer'
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#1D9E75',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    marginTop: '0.5rem'
  }
}

export default AddHabitForm