import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.jsx';
import { useTimetable } from '../../store/TimetableContext.jsx';
import styles from './Header.module.css';

const navItems = [
  { label: 'Chat', path: '/', end: true },
  { label: 'Calendar/Timetables', path: '/calendar' },
  { label: 'Travel Helper', path: '/travel-helper' },
  { label: 'Prepare for Exams', path: '/prepare-for-exams' },
  { label: 'Revision Resources', path: '/revision-resources' },
  { label: 'Revision Websites', path: '/revision-websites' },
];

const Header = () => {
  const { theme, setTheme } = useTheme();
  const { icsUrl, getNextLesson } = useTimetable();
  const nextLesson = getNextLesson(new Date());

  return (
    <header className={styles.header}>
      <div className={styles.brandBlock}>
        <div className={styles.logoGroup}>
          <div className={styles.crestBadge}>Latymer Upper School</div>
          <span className={styles.brandName}>
            FutureMind <span className={styles.ai}>AI</span>
          </span>
        </div>
      </div>

      <nav className={styles.navTabs}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.rightArea}>
        <div className={styles.lessonCard}>
          <span className={styles.lessonLabel}>Next Lesson</span>
          {nextLesson ? (
            <strong>{nextLesson.subject} · {nextLesson.room} · {nextLesson.startLabel}</strong>
          ) : icsUrl ? (
            <strong className={styles.lessonMuted}>No upcoming lessons</strong>
          ) : (
            <strong className={styles.lessonMuted}>Not connected</strong>
          )}
        </div>
        <div className={styles.actions}>
          <label className={styles.themeToggle}>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={(event) => setTheme(event.target.checked ? 'dark' : 'light')}
            />
            <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </label>
        </div>
      </div>
    </header>
  );
};

export default Header;
