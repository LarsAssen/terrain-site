import styles from './Offers.module.css';

const offers = [
  {
    pill: 'Coaching / 1:1',
    title: 'Work With Me',
    desc: 'A six-month engagement. We build your training, nutrition, and recovery around your actual life — not an idealized version of it. Limited spots.',
    action: 'Apply for a spot',
  },
  {
    pill: 'Newsletter / Free',
    title: 'The Long Run',
    desc: 'About endurance, attention, and what it takes to show up over years. Honest. Specific. No hacks. Every two weeks.',
    action: 'Read and subscribe',
  },
  {
    pill: 'Training Log / Public',
    title: '100-Mile Build',
    desc: 'My training log for the 100-mile attempt. Raw weekly entries — what worked, what didn\'t. No polish.',
    action: 'Follow the journey',
  },
];

export default function Offers() {
  return (
    <section className={styles.section} id="writing">
      <div className={styles.header}>
        <div
          className="ember-line reveal from-left"
          style={{ background: 'var(--dawn)', opacity: 0.5 } as React.CSSProperties}
        />
        <div
          className={`${styles.eyebrow} reveal from-left`}
          style={{ transitionDelay: '0.05s' }}
        >
          What's here
        </div>
        <h2
          className={`${styles.headline} reveal from-up`}
          style={{ transitionDelay: '0.1s' }}
        >
          Find what you're looking for.
        </h2>
        <p
          className={`${styles.sub} reveal from-up`}
          style={{ transitionDelay: '0.15s' }}
        >
          Three ways in. Pick the one that fits where you are right now.
        </p>
      </div>

      <div className={styles.grid}>
        {offers.map((offer, i) => (
          <div
            key={i}
            className={`${styles.card} reveal from-up`}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className={styles.accent} />
            <div className={styles.pill}>{offer.pill}</div>
            <h3 className={styles.title}>{offer.title}</h3>
            <p className={styles.desc}>{offer.desc}</p>
            <span className={styles.action}>{offer.action}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
