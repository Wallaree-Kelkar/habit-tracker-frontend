import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import HabitCard from '../components/HabitCard'
import AddHabitForm from '../components/AddHabitForm'
import HabitHeatmap from '../components/HabitHeatmap'
import api from '../api'
import OverviewCards from '../components/OverviewCards'
import StreakCelebration from '../components/StreakCelebration'

const MILESTONES = [3, 7, 14, 30]
function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [habits, setHabits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedHabit, setExpandedHabit] = useState(null)
  const [overview, setOverview] = useState(null)
  const [celebration, setCelebration] = useState(null)
  

  useEffect(() => {
    fetchHabits(), 
    fetchOverview()
  }, [])

  const fetchOverview = async () => {
  try {
    const res = await api.get('/stats/overview')
    setOverview(res.data)
  } catch (err) {
    console.error(err)
  }
}

  const fetchHabits = async () => {
    try {
      const response = await api.get('/habits')
      const habitsData = response.data.habits

      const habitsWithStreaks = await Promise.all(
        habitsData.map(async (habit) => {
          const streakRes = await api.get(`/habits/${habit.habit_id}/streak`)
          return {
            ...habit,
            currentStreak: streakRes.data.currentStreak
          }
        })
      )

      setHabits(habitsWithStreaks)
    } catch (err) {
      setError('Failed to load habits')
    } finally {
      setLoading(false)
    }
  }

  const handleComplete = async (habitId) => {
  try {
    const res = await api.post(`/habits/${habitId}/complete`)
    const streak = res.data.streak

    if (MILESTONES.includes(streak)) {
      const habit = habits.find(h => h.habit_id === habitId)
      setCelebration({ streak, habitName: habit.name })
    }

    fetchHabits()
    fetchOverview()
  } catch (err) {
    setError('Failed to mark habit complete')
  }
}

const handleAddHabit = async (habitData) => {
  try {
    await api.post('/habits', habitData)
    fetchHabits()
    fetchOverview()
  } catch (err) {
    setError('Failed to add habit')
  }
}

const handleDeleteHabit = async (habitId) => {
  try {
    await api.delete(`/habits/${habitId}`)
    fetchHabits()
    fetchOverview()
  } catch (err) {
    setError('Failed to delete habit')
  }
}
  const toggleHeatmap = (habitId) => {
    setExpandedHabit(expandedHabit === habitId ? null : habitId)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <h1 style={styles.logo}>🔥 Habit Tracker</h1>
        <div style={styles.navRight}>
          <button style={styles.navBtn} onClick={() => navigate('/stats')}>
          Stats
          </button>
          <span style={styles.username}>Hey, {user?.username}!</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Log out
          </button>
        </div>
      </nav>

      <main style={styles.main}>
        <h2 style={styles.heading}>Your Habits</h2>
        <p style={styles.sub}>Track your daily habits and build streaks.</p>
        {overview && <OverviewCards overview={overview} />}
        <AddHabitForm onAdd={handleAddHabit} />

        {error && <p style={styles.error}>{error}</p>}

        {loading ? (
          <p style={styles.loading}>Loading habits...</p>
        ) : habits.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No habits yet — add your first one above!</p>
          </div>
        ) : (
          habits.map(habit => (
            <div key={habit.habit_id}>
              <HabitCard
                habit={habit}
                onDelete={handleDeleteHabit}
                onComplete={handleComplete}
                onToggleHeatmap={toggleHeatmap}
              />
              {expandedHabit === habit.habit_id && (
                <HabitHeatmap habit={habit} />
              )}
            </div>
          ))
        )}
      </main>
      {celebration && (
  <StreakCelebration
    streak={celebration.streak}
    habitName={celebration.habitName}
    onClose={() => setCelebration(null)}
  />
)}
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  navbar: {
    backgroundColor: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
  },
  logo: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1D9E75'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
    
  },
  
  username: {
    fontSize: '14px',
    color: '#555'
  },
  logoutBtn: {
    padding: '7px 14px',
    backgroundColor: 'transparent',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '13px',
    cursor: 'pointer',
    color: '#555'
  },
  main: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  heading: {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '4px'
  },
  sub: {
    fontSize: '14px',
    color: '#888',
    marginBottom: '2rem'
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '3rem',
    textAlign: 'center',
    color: '#aaa',
    fontSize: '15px'
  },
  loading: {
    textAlign: 'center',
    color: '#aaa',
    padding: '2rem'
  },
  error: {
    color: '#e74c3c',
    fontSize: '13px',
    marginBottom: '1rem'
  },
  navBtn: {
  padding: '7px 14px',
  backgroundColor: 'transparent',
  border: '1px solid #ddd',
  borderRadius: '8px',
  fontSize: '13px',
  cursor: 'pointer',
  color: '#555'
}
}

export default Dashboard