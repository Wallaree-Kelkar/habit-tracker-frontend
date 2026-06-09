function OverviewCards({ overview }) {
  const cards = [
    {
      label: 'Total habits',
      value: overview.totalHabits,
      suffix: '',
      emoji: '📋'
    },
    {
      label: 'Done today',
      value: overview.completedToday,
      suffix: `/ ${overview.totalHabits}`,
      emoji: '✅'
    },
    {
      label: 'Best streak',
      value: overview.bestStreak,
      suffix: 'days',
      emoji: '🔥'
    },
    {
      label: 'Weekly rate',
      value: overview.weeklyRate,
      suffix: '%',
      emoji: '📈'
    }
  ]

  return (
    <div style={styles.grid}>
      {cards.map(card => (
        <div key={card.label} style={styles.card}>
          <span style={styles.emoji}>{card.emoji}</span>
          <p style={styles.label}>{card.label}</p>
          <p style={styles.value}>
            {card.value}
            <span style={styles.suffix}> {card.suffix}</span>
          </p>
        </div>
      ))}
    </div>
  )
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '2rem'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '1.25rem',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
  },
  emoji: {
    fontSize: '20px',
    display: 'block',
    marginBottom: '8px'
  },
  label: {
    fontSize: '11px',
    color: '#aaa',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '4px'
  },
  value: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#333'
  },
  suffix: {
    fontSize: '13px',
    fontWeight: '400',
    color: '#aaa'
  }
}

export default OverviewCards