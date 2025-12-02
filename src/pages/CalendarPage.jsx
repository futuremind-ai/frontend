import styles from './CalendarPage.module.css';

const mockWeek = [
  {
    day: 'Monday',
    lessons: [
      { time: '08:25 - 09:15', subject: 'Geography', room: 'E3' },
      { time: '09:15 - 10:00', subject: 'Mathematics', room: 'D4' },
      { time: '10:00 - 10:45', subject: 'Religion & Philosophy', room: 'F1' },
      { time: '11:15 - 12:00', subject: 'PE', room: 'Sports Hall' },
    ],
  },
  {
    day: 'Tuesday',
    lessons: [
      { time: '08:25 - 09:15', subject: 'Geography', room: 'E3' },
      { time: '09:15 - 10:00', subject: 'Mathematics', room: 'D4' },
      { time: '10:00 - 10:45', subject: 'Religion & Philosophy', room: 'F1' },
      { time: '11:15 - 12:00', subject: 'Physics', room: 'Science Building' },
    ],
  },
];

const CalendarPage = () => (
  <section className={styles.calendar}>
    <header className={styles.header}>
      <h1>Week Overview</h1>
      <button type="button" className={styles.button}>
        Export timetable (.ics)
      </button>
    </header>

    <div className={styles.grid}>
      {mockWeek.map((column) => (
        <div key={column.day} className={styles.column}>
          <h2>{column.day}</h2>
          <ul>
            {column.lessons.map((lesson) => (
              <li key={`${column.day}-${lesson.time}`}>
                <span className={styles.time}>{lesson.time}</span>
                <strong>{lesson.subject}</strong>
                <span className={styles.room}>{lesson.room}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default CalendarPage;
