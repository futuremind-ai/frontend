import styles from './PageSection.module.css';

const PageSection = ({ title, intro, children, className = '' }) => (
  <section className={`${styles.page} ${className}`.trim()}>
    <h1 className={styles.title}>{title}</h1>
    {intro ? <p className={styles.intro}>{intro}</p> : null}
    {children}
  </section>
);

export default PageSection;
