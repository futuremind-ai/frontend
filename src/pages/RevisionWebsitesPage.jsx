import styles from './RevisionPage.module.css';

const websites = [
  { name: 'BBC Bitesize', description: 'Concise topic summaries and quizzes tailored to UK curricula.' },
  { name: 'Seneca Learning', description: 'Adaptive revision courses that track progress automatically.' },
  { name: 'Physics & Maths Tutor', description: 'Past papers, mark schemes, and revision notes for STEM subjects.' },
];

const RevisionWebsitesPage = () => (
  <section className={styles.page}>
    <h1>Revision Websites</h1>
    <p className={styles.subtitle}>Trusted platforms recommended by teachers and older students.</p>
    <div className={styles.cardGrid}>
      {websites.map((site) => (
        <article key={site.name} className={styles.card}>
          <h2>{site.name}</h2>
          <p>{site.description}</p>
          <button type="button">Visit website</button>
        </article>
      ))}
    </div>
  </section>
);

export default RevisionWebsitesPage;
