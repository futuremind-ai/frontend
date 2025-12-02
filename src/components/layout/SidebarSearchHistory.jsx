import { useSearchHistory } from '../../store/SearchHistoryContext.js';
import styles from './SidebarSearchHistory.module.css';

const SidebarSearchHistory = () => {
  const { history } = useSearchHistory();

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Search History</h2>
      <ul className={styles.list}>
        {history.map((item) => (
          <li key={item}>
            <button type="button" className={styles.item}>
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarSearchHistory;
