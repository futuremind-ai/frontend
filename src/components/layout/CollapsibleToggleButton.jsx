import styles from './CollapsibleToggleButton.module.css';

const labelMap = {
  left: { open: 'Hide chat history', closed: 'Show chat history' },
  right: { open: 'Hide quick links', closed: 'Show quick links' },
};

const CollapsibleToggleButton = ({ position = 'left', open, onClick }) => {
  const label = open ? labelMap[position].open : labelMap[position].closed;

  return (
    <button
      type="button"
      className={`${styles.toggleButton} ${styles[position]}`}
      onClick={onClick}
      aria-expanded={open}
      aria-label={label}
    >
      <span className={styles.inner}>
        {position === 'left' ? (open ? '‹' : '›') : (open ? '›' : '‹')}
      </span>
    </button>
  );
};

export default CollapsibleToggleButton;
