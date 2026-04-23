import { useState } from 'react';
import styles from './EmailCapture.module.css';

const ARCHIVE_URL = 'BEEHIIV_ARCHIVE_URL'; // TODO: replace with your Beehiiv archive URL

export default function EmailCapture() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error('Subscribe failed');
      setSubmitted(true);
      setEmail('');
      setName('');
    } catch {
      setError('Something went wrong — try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.section} id="newsletter">
      <div className={`${styles.left} reveal from-left`}>
        <div className={styles.leftContent}>
          <div className={styles.eyebrow}>The Long Run — Newsletter</div>
          <div className={styles.divider} />
          <h2 className={styles.headline}>
            Honest writing about endurance, attention, and the long game.
          </h2>
          <p className={styles.body}>
            Every two weeks. No algorithms, no funnels. Just what I'm thinking about, what I'm training through, and what I'm reading.
          </p>
          <div className={styles.promise}>
            <span className={styles.promiseDot} />
            <span>No pitch. No sponsors. Unsubscribe in one click.</span>
          </div>
        </div>
        <div className={styles.issueCount}>28</div>
      </div>

      <div className={`${styles.right} reveal from-right`}>
        <div className={styles.formLabel}>Subscribe free</div>
        <form className={styles.formGroup} onSubmit={handleSubmit}>
          <input
            className={styles.input}
            type="text"
            placeholder="First name"
            autoComplete="given-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={styles.input}
            type="email"
            placeholder="Email address"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className={styles.submit} type="submit" disabled={loading}>
            {loading ? 'Joining…' : 'Join the list →'}
          </button>
        </form>
        {error && <div className={styles.errorText}>{error}</div>}
        <div className={`${styles.finePrint}${submitted ? ` ${styles.success}` : ''}`}>
          {submitted
            ? "You're in. First issue lands next week."
            : <>28 issues in. <a className={styles.archiveLink} href={ARCHIVE_URL} target="_blank" rel="noopener noreferrer">Read the archive</a> before you subscribe.</>}
        </div>
      </div>
    </section>
  );
}
