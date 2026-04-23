import { useState } from 'react';
import styles from './Resources.module.css';

type Filter = 'all' | 'free' | 'paid' | 'training' | 'recovery';

interface Resource {
  type: string;
  badge: 'free' | 'paid' | 'nyp';
  badgeLabel: string;
  title: string;
  desc: string;
  price: string;
  action: string;
  url: string;
  tags: string[];
}

const resources: Resource[] = [
  {
    type: 'PDF Guide',
    badge: 'free',
    badgeLabel: 'Free',
    title: 'Base Building for Desk Athletes',
    desc: 'An 8-week aerobic base protocol built around a 40-hour work week. No 2-hour morning runs required.',
    price: 'Free download',
    action: 'Get it',
    url: '/resources/base-building-desk-athletes.pdf', // TODO: upload PDF to /public/resources/
    tags: ['free', 'training'],
  },
  {
    type: 'Training Plan',
    badge: 'paid',
    badgeLabel: '$49',
    title: 'The 50K Foundation Plan',
    desc: '20 weeks. Three days of running, two strength sessions. Designed for people with day jobs and a first ultra on the calendar.',
    price: '$49',
    action: 'Buy now',
    url: 'GUMROAD_50K_PLAN_URL', // TODO: replace with Gumroad/Lemon Squeezy product URL
    tags: ['paid', 'training'],
  },
  {
    type: 'PDF + Worksheet',
    badge: 'free',
    badgeLabel: 'Free',
    title: 'The Recovery Audit',
    desc: 'A one-page framework for figuring out where your recovery is leaking. Sleep, stress, fueling, movement quality.',
    price: 'Free download',
    action: 'Get it',
    url: '/resources/recovery-audit.pdf', // TODO: upload PDF to /public/resources/
    tags: ['free', 'recovery'],
  },
  {
    type: 'Training Plan',
    badge: 'paid',
    badgeLabel: '$79',
    title: '100-Mile Build: Weeks 1–20',
    desc: 'The first half of the exact plan I\'m running right now. Updated as I go. Includes commentary on what I\'d do differently.',
    price: '$79',
    action: 'Buy now',
    url: 'GUMROAD_100MILE_PLAN_URL', // TODO: replace with Gumroad/Lemon Squeezy product URL
    tags: ['paid', 'training'],
  },
  {
    type: 'Reading List',
    badge: 'free',
    badgeLabel: 'Free',
    title: 'What I Actually Read',
    desc: 'Books, papers, and long reads that have shifted how I train and coach. Updated twice a year.',
    price: 'Free',
    action: 'View list',
    url: 'READING_LIST_URL', // TODO: replace with Notion page / Google Doc URL
    tags: ['free'],
  },
  {
    type: 'Video + PDF',
    badge: 'nyp',
    badgeLabel: 'Name Your Price',
    title: 'Morning Movement Primer',
    desc: '20 minutes of movement before the laptop opens. The exact sequence I\'ve used every day for two years.',
    price: 'Pay what\'s fair',
    action: 'Get it',
    url: 'GUMROAD_MOVEMENT_PRIMER_URL', // TODO: replace with Gumroad/Lemon Squeezy product URL
    tags: ['paid', 'recovery'],
  },
];

const filters: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Free', value: 'free' },
  { label: 'Paid', value: 'paid' },
  { label: 'Training', value: 'training' },
  { label: 'Recovery', value: 'recovery' },
];

export default function Resources() {
  const [active, setActive] = useState<Filter>('all');

  return (
    <section className={styles.section} id="resources">
      <div className={styles.header}>
        <div>
          <div className="ember-line reveal from-left" />
          <div
            className={`${styles.eyebrow} reveal from-left`}
            style={{ transitionDelay: '0.05s' }}
          >
            Resources
          </div>
          <h2
            className={`${styles.headline} reveal from-up`}
            style={{ transitionDelay: '0.1s' }}
          >
            Guides, plans, and tools. Some free. Some not.
          </h2>
        </div>
        <p
          className={`${styles.sub} reveal from-right`}
          style={{ transitionDelay: '0.15s' }}
        >
          Things I've made because I needed them and couldn't find them. Take what's useful.
        </p>
      </div>

      <div className={`${styles.filters} reveal from-up`}>
        {filters.map((f) => (
          <button
            key={f.value}
            className={`${styles.filterBtn} ${active === f.value ? styles.active : ''}`}
            onClick={() => setActive(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {resources.map((r, i) => {
          const visible = active === 'all' || r.tags.includes(active);
          return (
            <div
              key={i}
              className={`${styles.card} reveal from-up${visible ? '' : ` ${styles.hidden}`}`}
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
            >
              <div className={styles.tagRow}>
                <span className={styles.type}>{r.type}</span>
                <span className={`${styles.badge} ${styles[r.badge]}`}>{r.badgeLabel}</span>
              </div>
              <h3 className={styles.title}>{r.title}</h3>
              <p className={styles.desc}>{r.desc}</p>
              <div className={styles.footer}>
                <span className={styles.price}>{r.price}</span>
                <a
                  className={styles.action}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {r.action}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
