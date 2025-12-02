import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.js';
import styles from './Header.module.css';

const navItems = [
  { label: 'Calendar/Timetables', path: '/calendar' },
  { label: 'Travel Helper', path: '/travel-helper' },
  { label: 'Prepare for Exams', path: '/prepare-for-exams' },
  { label: 'Revision Resources', path: '/revision-resources' },
  { label: 'Revision Websites', path: '/revision-websites' },
];

const Header = ({ onToggleLeft, onToggleRight }) => {
  const { theme, setTheme } = useTheme();

  return (
    <header className={styles.header}>
      <div className={styles.brandBlock}>
        <button type="button" className={styles.drawerButton} onClick={onToggleLeft} aria-label="Toggle search history">
          ☰
        </button>
        <div className={styles.logoGroup}>
          <div className={styles.logoBadge}>Latymer Upper School</div>
          <span className={styles.brandName}>FutureMind AI</span>
        </div>
      </div>

      <nav className={styles.navTabs}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.rightArea}>
        <div className={styles.lessonCard}>
          <span className={styles.lessonLabel}>Next Lesson</span>
          <strong>Computing • D9 • 12:00</strong>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.drawerButton} onClick={onToggleRight} aria-label="Toggle quick actions">
            ☰
          </button>
          <label className={styles.themeToggle}>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={(event) => setTheme(event.target.checked ? 'dark' : 'light')}
            />
            <span>{theme === 'dark' ? 'Dark' : 'Light'} theme</span>
          </label>
        </div>
      </div>
    </header>
  );
};

export default Header;
