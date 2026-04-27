import PageSection from '../components/common/PageSection.jsx';
import styles from './TravelHelperPage.module.css';

const TravelHelperPage = () => (
  <PageSection title="Travel Helper">
    <div className={styles.travelGrid}>
      <div className={styles.mapPanel}>
        <span className={styles.mapPlaceholder}>School map preview</span>
      </div>
      <div className={styles.instructions}>
        <form className={styles.form}>
          <label>
            From
            <input placeholder="e.g. P21" defaultValue="P21" />
          </label>
          <label>
            To
            <input placeholder="e.g. D9" defaultValue="D9" />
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
    </div>
  </PageSection>
);

export default TravelHelperPage;
