import { useEffect, useRef } from 'react';
import styles from './ProofBar.module.css';

interface Stat {
  target: number;
  suffix: string;
  unit: string;
  label: string;
}

const stats: Stat[] = [
  { target: 100, suffix: '',   unit: 'mi', label: 'Race Target — 2026' },
  { target: 3,   suffix: '',   unit: 'yr', label: 'Coaching practice' },
  { target: 47,  suffix: 'k',  unit: '',   label: 'Training miles logged' },
  { target: 28,  suffix: '',   unit: 'wk', label: 'Into the 100-mile build' },
];

function CounterStat({ stat, delay }: { stat: Stat; delay: number }) {
  const countRef = useRef<HTMLSpanElement>(null);
  const observed = useRef(false);

  useEffect(() => {
    const el = countRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || observed.current) return;
          observed.current = true;
          const duration = 900;
          const start = performance.now();
          const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(easeOut(p) * stat.target) + stat.suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat]);

  return (
    <div
      className={`${styles.stat} reveal from-up`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className={styles.number}>
        <span className={styles.count} ref={countRef}>
          {stat.target}{stat.suffix}
        </span>
        {stat.unit && <em>{stat.unit}</em>}
      </div>
      <div className={styles.label}>{stat.label}</div>
    </div>
  );
}

export default function ProofBar() {
  return (
    <section className={styles.section} id="about">
      {stats.map((stat, i) => (
        <CounterStat key={i} stat={stat} delay={i * 0.08} />
      ))}
    </section>
  );
}
