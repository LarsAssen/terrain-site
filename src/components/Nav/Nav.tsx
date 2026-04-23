import styles from './Nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.nav} id="main-nav">
      <span className={styles.logo}>Terrain<em>.</em></span>
      <ul className={styles.links}>
        <li><a href="#coaching">Coaching</a></li>
        <li><a href="#resources">Resources</a></li>
        <li><a href="#writing">Writing</a></li>
        <li><a href="#about">About</a></li>
      </ul>
      <a href="#coaching" className={styles.cta}>Work With Me</a>
    </nav>
  );
}
