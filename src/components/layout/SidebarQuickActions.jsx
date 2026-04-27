import styles from './SidebarQuickActions.module.css';
import SidebarSectionTitle from './SidebarSectionTitle.jsx';

const quickActions = [
  { label: 'Attendance Records', icon: '🗂️', href: 'https://example.com/attendance' },
  { label: 'Mini Map', icon: '🗺️', href: 'https://example.com/map' },
  { label: 'Music Lessons', icon: '🎵', href: 'https://example.com/music' },
  { label: 'My Reports', icon: '💬', href: 'https://example.com/reports' },
  { label: 'Oliver', icon: 'ℹ️', href: 'https://example.com/library' },
  { label: 'Sport Fixtures', icon: '🌍', href: 'https://example.com/sport' },
  { label: 'SOCS', icon: '⭐', href: 'https://example.com/socs' },
  { label: 'Subject Sites', icon: '📚', href: 'https://example.com/subjects' },
];

const SidebarQuickActions = () => (
  <div className={styles.wrapper}>
    <SidebarSectionTitle className={styles.title}>Quick Links</SidebarSectionTitle>
    <ul className={styles.list}>
      {quickActions.map((action) => (
        <li key={action.label}>
          <a className={styles.link} href={action.href} target="_blank" rel="noreferrer">
            <span className={styles.icon}>{action.icon}</span>
            <span>{action.label}</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default SidebarQuickActions;
