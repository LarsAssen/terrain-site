import styles from './PullQuote.module.css';

export default function PullQuote() {
  return (
    <section className={styles.section}>
      <blockquote className={`${styles.quote} reveal from-left pullquote-text`}>
        "Lars doesn't coach you toward a goal. He coaches you toward a version of yourself who can sustain a lot of goals."
      </blockquote>
      <div className="reveal from-right" style={{ transitionDelay: '0.15s' }}>
        <p className={styles.attribution}>
          <strong>— Maya R.</strong>
          Senior PM · 2-year client · First marathon at 38
        </p>
        <a href="#coaching" className="arrow-link" style={{ color: 'var(--dawn)' }}>
          Read more from clients
        </a>
      </div>
    </section>
  );
}
