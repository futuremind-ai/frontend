import styles from './TravelHelperPage.module.css';
const TravelHelperPage = () => (
  <section className={styles.page}>
    <div className={styles.mapPanel}>
      <span className={styles.mapPlaceholder}>School map preview</span>
    </div>
    <div className={styles.instructions}>
      <h1>Find Your Route</h1>
      <form className={styles.form}>
        <label>
          From
          <input placeholder="e.g. P21" />
        </label>
        <label>
          To
          <input placeholder="e.g. D9" />
        </label>
        <button type="button">Get Directions</button>
      </form>
      <div className={styles.directionsBox}>
        <h2>Directions</h2>
        <p>
          Exit the music block at the bottom floor and enter the art block. Head through the cafe and turn right up
          the stairs.
        </p>
      </div>
    </div>
  </section>
);

export default TravelHelperPage;
