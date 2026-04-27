import { useState } from 'react';
import PageSection from '../components/common/PageSection.jsx';
import SegmentedTabs from '../components/common/SegmentedTabs.jsx';
import { addDays, startOfWeek } from '../utils/icsParser.js';
import { useTimetable } from '../store/TimetableContext.jsx';
import styles from './CalendarPage.module.css';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const WEEK_OPTIONS = [
  { value: 'this', label: 'This Week' },
  { value: 'next', label: 'Next Week' },
];

function formatDateRange(monday, friday) {
  const short = { day: 'numeric', month: 'short' };
  const full = { day: 'numeric', month: 'short', year: 'numeric' };
  return `${monday.toLocaleDateString('en-GB', short)} – ${friday.toLocaleDateString('en-GB', full)}`;
}

const CalendarPage = () => {
  const { icsUrl, setIcsUrl, clearIcsUrl, status, error, getWeekLessons } = useTimetable();
  const [week, setWeek] = useState('this');
  const [inputUrl, setInputUrl] = useState('');
  const [editing, setEditing] = useState(false);

  const today = new Date();
  const thisMonday = startOfWeek(today);
  const weekMonday = week === 'this' ? thisMonday : addDays(thisMonday, 7);
  const weekFriday = addDays(weekMonday, 4);
  const lessonsByDay = getWeekLessons(weekMonday);

  const handleSave = () => {
    const url = inputUrl.trim();
    if (!url) return;
    setIcsUrl(url);
    setEditing(false);
    setInputUrl('');
  };

  const handleChange = () => {
    setInputUrl(icsUrl || '');
    setEditing(true);
  };

  const handleRemove = () => {
    clearIcsUrl();
    setInputUrl('');
    setEditing(false);
  };

  const hostname = icsUrl
    ? (() => { try { return new URL(icsUrl).hostname; } catch { return icsUrl.slice(0, 30); } })()
    : '';

  return (
    <PageSection title="Week Overview" className={styles.calendar}>
      <div className={styles.calHeader}>
        <div className={styles.subscriptionControl}>
          {!icsUrl || editing ? (
            <div className={styles.urlInputRow}>
              <input
                className={styles.urlInput}
                type="text"
                placeholder="Paste subscription link… (https:// or webcal://)"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                autoFocus={editing}
              />
              <button className={styles.button} onClick={handleSave} type="button">Save</button>
              {editing && (
                <button className={styles.buttonGhost} onClick={() => setEditing(false)} type="button">Cancel</button>
              )}
            </div>
          ) : (
            <div className={styles.connectedPill}>
              <span className={styles.connectedDot} />
              <span className={styles.connectedHost}>{hostname}</span>
              <button className={styles.pillAction} onClick={handleChange} type="button">Change</button>
              <span className={styles.pillSep}>·</span>
              <button className={styles.pillAction} onClick={handleRemove} type="button">Remove</button>
            </div>
          )}
          {status === 'loading' && <span className={styles.statusLoading}>Refreshing…</span>}
          {status === 'error' && <span className={styles.statusError}>{error}</span>}
        </div>
      </div>

      <div className={styles.weekNav}>
        <SegmentedTabs options={WEEK_OPTIONS} value={week} onChange={setWeek} />
        <span className={styles.weekRange}>{formatDateRange(weekMonday, weekFriday)}</span>
      </div>

      {!icsUrl && !editing ? (
        <div className={styles.empty}>
          <p>Paste your school's subscription link above to see your timetable.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {DAYS.map((day) => (
            <div key={day} className={styles.column}>
              <h3 className={styles.dayLabel}>{day}</h3>
              <ul>
                {lessonsByDay[day].length === 0 ? (
                  <li className={styles.noLessons}>No lessons</li>
                ) : (
                  lessonsByDay[day].map((lesson, i) => (
                    <li key={lesson.id} className={styles.lesson} data-index={i}>
                      <span className={styles.subject}>{lesson.subject}</span>
                      {lesson.room && <span className={styles.room}>{lesson.room}</span>}
                      <div className={styles.tooltip}>
                        <span className={styles.tooltipTime}>{lesson.timeRange}</span>
                        <span className={styles.tooltipSubject}>{lesson.subject}</span>
                        {lesson.teacher && <span className={styles.tooltipTeacher}>{lesson.teacher}</span>}
                        {lesson.room && <span className={styles.tooltipRoom}>{lesson.room}</span>}
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>
      )}
    </PageSection>
  );
};

export default CalendarPage;
