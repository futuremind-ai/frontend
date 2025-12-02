import styles from './RevisionPage.module.css';

const resources = [
  {
    title: 'Science Revision Pack',
    description: 'Practice questions, mark schemes, and topic summaries curated by the FutureMind team.',
  },
  {
    title: 'English Essay Toolkit',
    description: 'Structure templates, exemplar essays, and language analysis prompts.',
  },
  {
    title: 'Maths Dr Frost Playlist',
    description: 'Targeted problem sets for Algebra, Calculus, and Mechanics.',
  },
];

const RevisionResourcesPage = () => (
  <section className={styles.page}>
    <h1>Revision Resources</h1>
    <p className={styles.subtitle}>Hand-picked materials to help you prepare for assessments efficiently.</p>
    <div className={styles.cardGrid}>
      {resources.map((resource) => (
        <article key={resource.title} className={styles.card}>
          <h2>{resource.title}</h2>
          <p>{resource.description}</p>
          <button type="button">Open resource</button>
        </article>
      ))}
    </div>
  </section>
);

export default RevisionResourcesPage;
