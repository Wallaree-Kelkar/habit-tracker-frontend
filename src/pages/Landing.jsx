import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FEATURES = [
  {
    title: 'Build streaks',
    desc: 'Stay consistent day after day. Hit milestones and celebrate every win — even a 3-day streak deserves confetti.'
  },
  {
    title: 'Visual heatmap',
    desc: 'See your consistency at a glance. A 90-day grid that fills up as you show up — just like GitHub but for your life.'
  },
  {
    title: 'Honest stats',
    desc: "Weekly and monthly breakdowns with zero sugarcoating. Crushing it? We'll tell you. Slacking? We'll tell you that too."
  }
]

function Landing() {
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)
  const [counter, setCounter] = useState(0)
  const [cardsVisible, setCardsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    setTimeout(() => setCardsVisible(true), 600)

    let count = 0
    const interval = setInterval(() => {
      count++
      setCounter(count)
      if (count >= 21) clearInterval(interval)
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div style={styles.page}>
      <nav style={styles.navbar}>
        <span style={styles.logo}> Habit Tracker</span>
        <div style={styles.navBtns}>
          <button style={styles.navLogin} onClick={() => navigate('/login')}>
            Log in
          </button>
          <button style={styles.navRegister} onClick={() => navigate('/register')}>
            Get started
          </button>
        </div>
      </nav>

      <section style={styles.hero}>
        <div style={{
          ...styles.heroContent,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease'
        }}>
          <div style={styles.badge}>
             {counter} day streak and counting
          </div>

          <h1 style={styles.headline}>
            Build habits that<br />
            <span style={styles.accent}>actually stick.</span>
          </h1>

          <p style={styles.subheadline}>
            Track your daily habits, visualise your consistency,
            and get brutally honest feedback on your progress.
            No fluff. Just results.
          </p>

          <div style={styles.heroBtns}>
            <button
              style={styles.primaryBtn}
              onClick={() => navigate('/register')}
            >
              Start for free →
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={() => navigate('/login')}
            >
              I already have an account
            </button>
          </div>
        </div>
      </section>

      <section style={styles.features}>
        <h2 style={styles.featuresTitle}>Everything you need. Nothing you don't.</h2>
        <div style={styles.featureGrid}>
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              style={{
                ...styles.featureCard,
                opacity: cardsVisible ? 1 : 0,
                transform: cardsVisible ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`
              }}
            >
              <span style={styles.featureEmoji}>{f.emoji}</span>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Ready to build something lasting?</h2>
        <p style={styles.ctaSub}>Takes 30 seconds to set up. Free forever.</p>
        <button
          style={styles.primaryBtn}
          onClick={() => navigate('/register')}
        >
          Start for free →
        </button>
      </section>

      <footer style={styles.footer}>
        <p style={styles.footerText}>Built with React, Node.js & MySQL</p>
      </footer>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0a',
    color: '#f0f0f0',
    fontFamily: "'Segoe UI', sans-serif"
  },
  navbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.25rem 2.5rem',
    borderBottom: '1px solid #1e1e1e'
  },
  logo: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1D9E75'
  },
  navBtns: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  navLogin: {
    padding: '8px 18px',
    backgroundColor: 'transparent',
    border: '1px solid #333',
    borderRadius: '8px',
    color: '#aaa',
    fontSize: '13px',
    cursor: 'pointer'
  },
  navRegister: {
    padding: '8px 18px',
    backgroundColor: '#1D9E75',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  hero: {
    maxWidth: '780px',
    margin: '0 auto',
    padding: '7rem 2rem 5rem',
    textAlign: 'center'
  },
  heroContent: {},
  badge: {
    display: 'inline-block',
    backgroundColor: '#1a2e24',
    color: '#1D9E75',
    border: '1px solid #1D9E75',
    borderRadius: '99px',
    padding: '6px 16px',
    fontSize: '13px',
    fontWeight: '500',
    marginBottom: '2rem'
  },
  headline: {
    fontSize: '58px',
    fontWeight: '700',
    lineHeight: 1.15,
    marginBottom: '1.5rem',
    color: '#ffffff',
    letterSpacing: '-0.02em'
  },
  accent: {
    color: '#1D9E75'
  },
  subheadline: {
    fontSize: '18px',
    color: '#888',
    lineHeight: 1.7,
    marginBottom: '2.5rem',
    maxWidth: '560px',
    margin: '0 auto 2.5rem'
  },
  heroBtns: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  primaryBtn: {
    padding: '14px 28px',
    backgroundColor: '#1D9E75',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    letterSpacing: '0.01em'
  },
  secondaryBtn: {
    padding: '14px 28px',
    backgroundColor: 'transparent',
    color: '#888',
    border: '1px solid #333',
    borderRadius: '10px',
    fontSize: '15px',
    cursor: 'pointer'
  },
  features: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '4rem 2rem'
  },
  featuresTitle: {
    fontSize: '28px',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#fff'
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px'
  },
  featureCard: {
    backgroundColor: '#141414',
    borderRadius: '16px',
    padding: '2rem 1.5rem',
    border: '1px solid #222'
  },
  featureEmoji: {
    fontSize: '32px',
    display: 'block',
    marginBottom: '1rem'
  },
  featureTitle: {
    fontSize: '17px',
    fontWeight: '600',
    marginBottom: '10px',
    color: '#fff'
  },
  featureDesc: {
    fontSize: '14px',
    color: '#777',
    lineHeight: '1.7'
  },
  cta: {
    textAlign: 'center',
    padding: '5rem 2rem',
    borderTop: '1px solid #1a1a1a'
  },
  ctaTitle: {
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '12px',
    color: '#fff'
  },
  ctaSub: {
    fontSize: '15px',
    color: '#666',
    marginBottom: '2rem'
  },
  footer: {
    textAlign: 'center',
    padding: '2rem',
    borderTop: '1px solid #1a1a1a'
  },
  footerText: {
    fontSize: '12px',
    color: '#444'
  }
}

export default Landing