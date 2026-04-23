import styles from './ThreeQuestions.module.css';

const items = [
  {
    num: '01 — Who',
    question: 'Who is Lars?',
    answer: (
      <>
        I'm a coach and a knowledge worker. I'm training for a 100-mile ultramarathon and documenting the whole thing publicly. I don't have all the answers. <strong>I'm building the map as I go.</strong>
      </>
    ),
  },
  {
    num: '02 — Who I Help',
    question: 'Who is Terrain for?',
    answer: (
      <>
        People with demanding cognitive jobs who want a physical practice that doesn't wreck them. <strong>People who are curious, not desperate.</strong> Who train with intention and still show up sharp.
      </>
    ),
  },
  {
    num: '03 — Proof',
    question: 'Why should I listen?',
    answer: (
      <>
        I've been the person at the laptop at 11pm, running on cortisol and skipped lunches. I know what it costs. <strong>I've built a different approach, and I coach others through it.</strong>
      </>
    ),
  },
];

export default function ThreeQuestions() {
  return (
    <section className={styles.section}>
      {items.map((item, i) => (
        <div
          key={i}
          className={`${styles.item} reveal from-up three-q-item`}
          style={{ transitionDelay: `${i * 0.1}s` }}
        >
          <div className={styles.num}>{item.num}</div>
          <h2 className={styles.question}>{item.question}</h2>
          <p className={styles.answer}>{item.answer}</p>
        </div>
      ))}
    </section>
  );
}
