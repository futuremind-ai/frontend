import styles from './SegmentedTabs.module.css';

const SegmentedTabs = ({ options, value, onChange, tone = 'accent' }) => (
  <div className={styles.tabs}>
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        className={`${styles.tab} ${value === option.value ? styles.active : ''} ${styles[tone]}`}
        onClick={() => onChange(option.value)}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default SegmentedTabs;
