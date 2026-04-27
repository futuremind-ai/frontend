import { useState } from 'react';
import styles from './SidebarQuickActions.module.css';
import SidebarSectionTitle from './SidebarSectionTitle.jsx';

const subjectSites = [
  { label: 'Academic Mentoring', href: 'https://sites.google.com/latymer-upper.org/amd-resouces/home' },
  { label: 'Art', href: 'https://sites.google.com/latymer-upper.org/artandphotography/home?authuser=0' },
  { label: 'Activities Week', href: 'https://sites.google.com/latymer-upper.org/activities-week/home' },
  { label: 'Biology', href: 'https://sites.google.com/latymer-upper.org/biology/home' },
  { label: 'Chemistry', href: 'https://sites.google.com/latymer-upper.org/chemistry/home' },
  { label: 'Classics', href: 'https://sites.google.com/latymer-upper.org/classics/home' },
  { label: 'Computer Science', href: 'https://sites.google.com/latymer-upper.org/computerscience/home' },
  { label: 'Design', href: 'https://www.latymerupperdesign.com/' },
  { label: 'Drama', href: 'https://sites.google.com/latymer-upper.org/drama/home' },
  { label: 'Economics & Politics', href: 'https://sites.google.com/latymer-upper.org/polecon/home' },
  { label: 'English', href: 'https://sites.google.com/latymer-upper.org/english/home' },
  { label: 'Extended Project', href: 'https://sites.google.com/latymer-upper.org/extended-project/home' },
  { label: 'French', href: 'https://sites.google.com/latymer-upper.org/french/home' },
  { label: 'Geography', href: 'https://sites.google.com/latymer-upper.org/geography/home' },
  { label: 'German', href: 'https://sites.google.com/latymer-upper.org/german/german' },
  { label: 'History', href: 'https://sites.google.com/latymer-upper.org/latymerhistorydepartment/home' },
  { label: 'Library', href: 'https://sites.google.com/latymer-upper.org/library' },
  { label: 'Mandarin', href: 'https://sites.google.com/latymer-upper.org/mandarin/home' },
  { label: 'Maths', href: 'https://sites.google.com/latymer-upper.org/maths/maths-home' },
  { label: 'Music', href: 'https://sites.google.com/latymer-upper.org/music-department/home' },
  { label: 'PE', href: 'https://sites.google.com/latymer-upper.org/healthwellbeing/home' },
  { label: 'Physics', href: 'https://sites.google.com/latymer-upper.org/lus-physics/home' },
  { label: 'PSHE', href: 'https://sites.google.com/latymer-upper.org/luspshce/home' },
  { label: 'Religion & Philosophy', href: 'https://sites.google.com/latymer-upper.org/religiousstudies/home' },
  { label: 'Spanish', href: 'https://sites.google.com/latymer-upper.org/spanish/home' },
];

const quickActions = [
  { label: 'Mini Map', icon: '🗺️', href: '' },
  { label: 'Music Lessons', icon: '🎵', href: '' },
  { label: 'School Reports', icon: '💬', href: 'https://latymerupper.students.isams.cloud/api/profile/schoolreports/' },
  { label: 'Oliver Library', icon: 'ℹ️', href: 'https://latymer-upper.oliverasp.co.uk/library/home/news' },
  { label: 'Sports Fixtures', icon: '🏅', href: 'https://portal.latymer-upper.org/sports-results/22' },
  { label: 'SOCS', icon: '⭐', href: 'https://www.socscms.com/login/161' },
];

const SidebarQuickActions = () => {
  const [subjectsOpen, setSubjectsOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <SidebarSectionTitle className={styles.title}>Quick Links</SidebarSectionTitle>
      <ul className={styles.list}>
        {quickActions.map((action) =>
          action.href ? (
            <li key={action.label}>
              <a className={styles.link} href={action.href} target="_blank" rel="noreferrer">
                <span className={styles.icon}>{action.icon}</span>
                <span>{action.label}</span>
              </a>
            </li>
          ) : (
            <li key={action.label}>
              <span className={`${styles.link} ${styles.disabled}`}>
                <span className={styles.icon}>{action.icon}</span>
                <span>{action.label}</span>
              </span>
            </li>
          )
        )}
        <li>
          <button
            className={`${styles.link} ${styles.subjectsToggle}`}
            onClick={() => setSubjectsOpen((o) => !o)}
          >
            <span className={styles.icon}>📚</span>
            <span>Subject Sites</span>
            <span className={styles.chevron}>{subjectsOpen ? '▲' : '▼'}</span>
          </button>
          {subjectsOpen && (
            <ul className={styles.subList}>
              {subjectSites.map((s) => (
                <li key={s.label}>
                  <a className={styles.subLink} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      </ul>
    </div>
  );
};

export default SidebarQuickActions;
