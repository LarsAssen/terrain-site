import { useEffect, useRef } from 'react';
import styles from './About.module.css';

export default function About() {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!innerRef.current) return;
      const rect = innerRef.current.closest('section')!.getBoundingClientRect();
      const offset = (window.innerHeight / 2 - rect.top - rect.height / 2) * 0.08;
      innerRef.current.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className={styles.section} id="coaching">
      <div className={styles.photoCol}>
        <div className={styles.photoInner} ref={innerRef}>
          <div className={styles.photo} />
          <div className={styles.photoGradient} />
        </div>
      </div>
      <div className={styles.content}>
        <div className="ember-line reveal from-left" />
        <div
          className={`${styles.eyebrow} reveal from-left`}
          style={{ transitionDelay: '0.05s' }}
        >
          About Lars
        </div>
        <h2
          className={`${styles.headline} reveal from-left`}
          style={{ transitionDelay: '0.1s' }}
        >
          I coach the way I want to be coached.
        </h2>
        <p
          className={`${styles.body} reveal from-left`}
          style={{ transitionDelay: '0.15s' }}
        >
          I spent years treating my body like a machine I could push and repair as needed. It worked, until it didn't. Two burnouts, one stress fracture, and a lot of time in physical therapy later — I built something different.
        </p>
        <p
          className={`${styles.body} reveal from-left`}
          style={{ transitionDelay: '0.2s' }}
        >
          Terrain combines endurance training, strength foundations, recovery, and honest reflection. For people who think deeply for a living and want a body that's still there in twenty years.
        </p>
        <a
          href="#coaching"
          className="arrow-link reveal from-left"
          style={{ transitionDelay: '0.25s' }}
        >
          See how coaching works
        </a>
      </div>
    </section>
  );
}
