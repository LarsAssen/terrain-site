import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg} ref={bgRef} />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.pill}>
          <span className={styles.pillLabel}>Terrain / Holistic Performance</span>
          <span className={styles.pillDot} />
        </div>
        <div className={styles.emberLine} />
        <h1 className={styles.headline}>
          Coaching for knowledge workers who want to build a <em>body that holds up.</em>
        </h1>
        <p className={styles.sub}>
          Not a training plan. Not a nutrition hack. A complete practice — built around how you actually live and work.
        </p>
        <div className={styles.ctas}>
          <a href="#coaching" className="btn-primary">Work With Me</a>
          <a href="#writing" className="btn-ghost">Read My Stuff</a>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <div className={styles.scrollArrow}>
          <span />
          <span />
        </div>
        <span className={styles.scrollLabel}>scroll</span>
      </div>

      <div className={styles.corner}>
        <div className="three-dots">
          <span className="d1" />
          <span className="d2" />
          <span className="d3" />
        </div>
      </div>
    </section>
  );
}
