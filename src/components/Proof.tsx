import styles from './Proof.module.css';

const TESTIMONIALS = [
  {
    quote: "NeuralFlow cut our data pipeline build time from weeks to hours. The state isolation in their platform is unlike anything we've used before.",
    name: 'Priya Sharma', role: 'Head of Data Engineering', company: 'Zomato', avatar: 'PS',
  },
  {
    quote: "We process 2 billion events per day through NeuralFlow. The 99.99% SLA isn't just a number — it's what keeps our payments running.",
    name: 'Marcus Chen', role: 'VP Infrastructure', company: 'Razorpay', avatar: 'MC',
  },
  {
    quote: "The bento interface made it trivial to onboard our whole team. Everyone from data scientists to ops can see what's happening in real time.",
    name: 'Aiyana Torres', role: 'CTO', company: 'DataStream Inc.', avatar: 'AT',
  },
];

const LOGOS = ['Zomato', 'Razorpay', 'Flipkart', 'CRED', 'Meesho', 'Groww'];

export default function Proof() {
  return (
    <section id="proof" className={styles.section} aria-labelledby="proof-heading">
      <div className="container">
        <div className={styles.logoBar} aria-label="Trusted by leading companies">
          <p className={styles.logoBarLabel}>Trusted by teams at</p>
          <ul className={styles.logos} role="list">
            {LOGOS.map(l => (
              <li key={l} className={styles.logoItem}><span>{l}</span></li>
            ))}
          </ul>
        </div>

        <header className={styles.header}>
          <div className="section-label">Social Proof</div>
          <h2 id="proof-heading" className={styles.heading}>
            Loved by data teams<br />
            <span className="gradient-text">worldwide.</span>
          </h2>
          <div className={styles.storyControls} aria-label="Customer story navigation">
            <button className={styles.storyBtn} type="button" aria-label="Previous customer story">
              <img src="/svgs/chevron-left.svg" width="16" height="16" alt="" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className={styles.grid} role="list">
          {TESTIMONIALS.map(t => (
            <figure key={t.name} className={`glass-card ${styles.card}`} role="listitem">
              {/* Stars using asset SVG */}
              <div className={styles.stars} aria-label="5 out of 5 stars">
                {Array.from({length: 5}).map((_, i) => (
                  <img key={i} src="/svgs/arrow-trending-up.svg" width="14" height="14" alt=""
                       aria-hidden="true"
                       style={{filter:'invert(72%) sepia(80%) saturate(500%) hue-rotate(5deg) brightness(105%)',
                               transform:'rotate(-45deg)'}} />
                ))}
              </div>
              <blockquote className={styles.quote}><p>{t.quote}</p></blockquote>
              <figcaption className={styles.author}>
                <div className={styles.avatar} aria-hidden="true">{t.avatar}</div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}, <strong>{t.company}</strong></p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
