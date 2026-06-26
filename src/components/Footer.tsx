import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.logo}>NeuralFlow</p>
          <p className={styles.tagline}>AI-native data automation, at any scale.</p>
          <a className={styles.statusLink} href="#proof">
            <img src="/svgs/link.svg" width="16" height="16" alt="" aria-hidden="true" />
            Customer proof
          </a>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <div className={styles.col}>
            <p className={styles.colTitle}>Product</p>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#">Changelog</a>
            <a href="#">Roadmap</a>
          </div>
          <div className={styles.col}>
            <p className={styles.colTitle}>Company</p>
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div className={styles.col}>
            <p className={styles.colTitle}>Legal</p>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Security</a>
          </div>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {new Date().getFullYear()} NeuralFlow AI. All rights reserved.</p>
        <a className={styles.backTop} href="#main-content" aria-label="Back to top">
          <span>Back to top</span>
          <img src="/svgs/chevron-up-solid.svg" width="14" height="14" alt="" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
