import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>Terrain.</span>
      <ul className={styles.links}>
        <li><a href="#coaching">Coaching</a></li>
        <li><a href="#resources">Resources</a></li>
        <li><a href="#writing">Writing</a></li>
        <li><a href="#newsletter">Newsletter</a></li>
        <li><a href="#about">About</a></li>
      </ul>
      <div className={styles.right}>
        <div className="three-dots">
          <span className="d1" />
          <span className="d2" style={{ background: 'var(--canopy)' }} />
          <span className="d3" />
        </div>
        <span className={styles.copy}>© 2026 Lars / Terrain</span>
      </div>
    </footer>
  );
}
