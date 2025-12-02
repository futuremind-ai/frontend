import styles from './PrepareForExamsPage.module.css';

const tips = [
  {
    title: 'Map your revision plan',
    description: 'Break your subjects into topics and assign each to a free slot in your calendar.',
  },
  {
    title: 'Mix active recall',
    description: 'Use flashcards, quizzes, or teach a friend to solidify understanding.',
  },
  {
    title: 'Schedule breaks',
    description: 'FutureMind recommends 45-minute focus blocks with 10-minute breaks.',
  },
];

const PrepareForExamsPage = () => (
  <section className={styles.page}>
    <h1>Prepare for Exams</h1>
    <p className={styles.lede}>FutureMind can help organise your schedule while these quick wins boost your revision.</p>
    <ul className={styles.tipList}>
      {tips.map((tip) => (
        <li key={tip.title}>
          <h2>{tip.title}</h2>
          <p>{tip.description}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default PrepareForExamsPage;
