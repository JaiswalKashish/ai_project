import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* Background orbs */}
      <div className={`glow-orb ${styles.orb1}`} aria-hidden="true" />
      <div className={`glow-orb ${styles.orb2}`} aria-hidden="true" />
      <div className={`glow-orb ${styles.orb3}`} aria-hidden="true" />

      {/* Grid pattern */}
      <div className={styles.grid} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Badge — uses arrow-trending-up SVG from asset pack */}
        <div className="section-label animate-fadeUp" aria-label="New release">
          <img src="/svgs/arrow-trending-up.svg" width="14" height="14" alt="" aria-hidden="true"
               style={{filter:'invert(72%) sepia(80%) saturate(500%) hue-rotate(5deg) brightness(105%)'}} />
          Introducing NeuralFlow v3.0
        </div>

        <h1 id="hero-heading" className={`${styles.heading} animate-fadeUp delay-100`}>
          Automate Everything.<br />
          <span className="gradient-text">Intelligently.</span>
        </h1>

        <p className={`${styles.sub} animate-fadeUp delay-200`}>
          NeuralFlow is the AI-native data automation platform that transforms raw signals
          into intelligent decisions — at enterprise scale, with zero friction.
        </p>

        <div className={`${styles.actions} animate-fadeUp delay-300`}>
          <a href="#pricing" className="btn-primary">
            Start Free Trial
            <img src="/svgs/chevron-right.svg" width="16" height="16" alt="" aria-hidden="true"
                 style={{filter:'invert(0%) brightness(0%)'}} />
          </a>
          <a href="#features" className="btn-secondary">
            See How It Works
          </a>
        </div>

        <dl className={`${styles.stats} animate-fadeIn delay-400`}>
          {[
            { value: '10B+',   label: 'Events processed daily' },
            { value: '99.9%',  label: 'Uptime SLA'             },
            { value: '<50ms',  label: 'Median latency'         },
            { value: '2,400+', label: 'Enterprise customers'   },
          ].map(s => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.statVal}>{s.value}</dt>
              <dd className={styles.statLabel}>{s.label}</dd>
            </div>
          ))}
        </dl>

        {/* Hero visual — terminal with cube icon from asset pack */}
        <div className={`${styles.visual} animate-scaleIn delay-300`} aria-hidden="true">
          <div className={styles.visualInner}>
            <div className={styles.terminal}>
              <div className={styles.terminalBar}>
                <span /><span /><span />
                <code className={styles.terminalTitle}>pipeline.yaml</code>
              </div>
              <pre className={styles.code}>{`pipeline:
  name: fraud-detection
  trigger: realtime
  steps:
    - ingest:   kafka://events
    - enrich:   model/v3-fraud
    - route:
        high_risk:  → alert
        low_risk:   → archive
  sla: 45ms`}</pre>
            </div>

            <div className={`${styles.floatCard} ${styles.fc1}`}>
              <span className={styles.fcDot} style={{background:'#FFC801'}}/>
              <span>98.7% accuracy</span>
            </div>
            <div className={`${styles.floatCard} ${styles.fc2}`}>
              <span className={styles.fcDot} style={{background:'#FF9932'}}/>
              <span>42ms latency</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
