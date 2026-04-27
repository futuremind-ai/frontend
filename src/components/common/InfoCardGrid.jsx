import styles from './InfoCardGrid.module.css';

const InfoCardGrid = ({ items, titleKey = 'title', descriptionKey = 'description', actionLabel = null }) => (
  <div className={styles.cardGrid}>
    {items.map((item) => {
      const title = item[titleKey];
      const description = item[descriptionKey];

      return (
        <article key={title} className={styles.card}>
          <h2>{title}</h2>
          <p>{description}</p>
          {actionLabel ? <button type="button">{actionLabel}</button> : null}
        </article>
      );
    })}
  </div>
);

export default InfoCardGrid;
