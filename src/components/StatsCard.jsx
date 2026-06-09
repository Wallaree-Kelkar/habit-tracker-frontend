function getComment(pct) {
  if (pct >= 90) return { text: "Awesome!!! You're a rare, consistent specimen. Keep it up!" }
  if (pct >= 70) return { text: "Solid work! Very good.."}
  if (pct >= 50) return { text: "More than half — decent, but you know you can do better." }
  if (pct >= 30) return { text: "Keep going, you got this! Try to be more consistent, okay?"}
  if (pct > 0)  return { text: "Womp womp."}
  return { text: "Hasn't been started yet. Today's a good day to begin." }
}

function StatsCard({ stat }) {
  const weeklyComment = getComment(stat.weeklyPct)
  const monthlyComment = getComment(stat.monthlyPct)

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={{
          ...styles.colorDot,
          backgroundColor: stat.color
        }} />
        <h3 style={styles.name}>{stat.name}</h3>
      </div>

      <div style={styles.row}>
        <div style={styles.statBox}>
          <p style={styles.statLabel}>This week</p>
          <p style={styles.statNum}>{stat.weeklyPct}%</p>
          <p style={styles.statSub}>{stat.weeklyCount} of 7 days</p>
        </div>
        <div style={styles.statBox}>
          <p style={styles.statLabel}>This month</p>
          <p style={styles.statNum}>{stat.monthlyPct}%</p>
          <p style={styles.statSub}>{stat.monthlyCount} of 30 days</p>
        </div>
      </div>

      <div style={styles.commentBox}>
        <span style={styles.emoji}>{weeklyComment.emoji}</span>
        <p style={styles.commentText}>{weeklyComment.text}</p>
      </div>
    </div>
  )
}

const styles = {
  card: {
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
  name: {
    fontSize: '15px',
    fontWeight: '500'
  },
  row: {
    display: 'flex',
    gap: '12px',
    marginBottom: '1rem'
  },
  statBox: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    padding: '0.75rem 1rem'
  },
  statLabel: {
    fontSize: '11px',
    color: '#aaa',
    marginBottom: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  statNum: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '2px'
  },
  statSub: {
    fontSize: '12px',
    color: '#bbb'
  },
  commentBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    padding: '0.75rem 1rem'
  },
  emoji: {
    fontSize: '18px',
    flexShrink: 0
  },
  commentText: {
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.5'
  }
}

export default StatsCard