import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import StatsCard from '../components/StatsCard'
import api from '../api'

function Stats() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await api.get('/stats')
      setStats(res.data.stats)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const mostConsistent = stats.length > 0
    ? stats.reduce((a, b) => a.weeklyPct > b.weeklyPct ? a : b)
    : null

  const needsWork = stats.length > 0
    ? stats.reduce((a, b) => a.weeklyPct < b.weeklyPct ? a : b)
    : null

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <h1 style={styles.logo}>🔥 Habit Tracker</h1>
        <div style={styles.navRight}>
          <button style={styles.navBtn} onClick={() => navigate('/dashboard')}>
            Dashboard
          </button>
          <span style={styles.username}>Hey, {user?.username}!</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Log out
          </button>
        </div>
      </nav>

      <main style={styles.main}>
        <h2 style={styles.heading}>Your Stats</h2>
        <p style={styles.sub}>How are your habits looking this week?</p>

        {mostConsistent && needsWork && mostConsistent.habit_id !== needsWork.habit_id && (
          <div style={styles.overviewBox}>
            <p style={styles.overviewText}>
              🏆 You're most consistent with <strong>{mostConsistent.name}</strong> — keep it up!
            </p>
            <p style={styles.overviewText}>
              ⚠️ <strong>{needsWork.name}</strong> needs more attention this week.
            </p>
          </div>
        )}

        {loading ? (
          <p style={styles.loading}>Loading stats...</p>
        ) : stats.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No habits yet — add some from the dashboard!</p>
          </div>
        ) : (
          stats.map(stat => (
            <StatsCard key={stat.habit_id} stat={stat} />
          ))
        )}
      </main>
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
  navBtn: {
    padding: '7px 14px',
    backgroundColor: 'transparent',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '13px',
    cursor: 'pointer',
    color: '#555'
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
  overviewBox: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '1.25rem',
    marginBottom: '1.5rem',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
  },
  overviewText: {
    fontSize: '14px',
    color: '#444',
    marginBottom: '6px',
    lineHeight: '1.5'
  },
  loading: {
    textAlign: 'center',
    color: '#aaa',
    padding: '2rem'
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '3rem',
    textAlign: 'center',
    color: '#aaa',
    fontSize: '15px'
  }
}

export default Stats