import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChatHistory } from '../../store/ChatHistoryContext.jsx';
import SidebarSectionTitle from './SidebarSectionTitle.jsx';
import styles from './SidebarChatHistory.module.css';

const DAY = 86400000;

const groupSessions = (sessions) => {
  const now = Date.now();
  const today = [], yesterday = [], week = [], older = [];
  for (const s of sessions) {
    const age = now - s.updatedAt;
    if (age < DAY) today.push(s);
    else if (age < 2 * DAY) yesterday.push(s);
    else if (age < 7 * DAY) week.push(s);
    else older.push(s);
  }
  return { today, yesterday, week, older };
};

const relTime = (ts) => {
  const age = Date.now() - ts;
  const m = Math.floor(age / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};

const SessionItem = ({ session, active, onLoad, onDelete }) => (
  <li className={`${styles.item} ${active ? styles.itemActive : ''}`}>
    <button type="button" className={styles.itemBtn} onClick={() => onLoad(session.id)}>
      <span className={styles.itemTitle}>{session.title}</span>
      <span className={styles.itemTime}>{relTime(session.updatedAt)}</span>
    </button>
    <button
      type="button"
      className={styles.deleteBtn}
      onClick={() => onDelete(session.id)}
      aria-label="Delete conversation"
    >
      ×
    </button>
  </li>
);

const Section = ({ label, sessions, activeId, onLoad, onDelete }) => {
  if (!sessions.length) return null;
  return (
    <>
      <li className={styles.groupLabel}>{label}</li>
      {sessions.map((s) => (
        <SessionItem
          key={s.id}
          session={s}
          active={s.id === activeId}
          onLoad={onLoad}
          onDelete={onDelete}
        />
      ))}
    </>
  );
};

const SidebarChatHistory = () => {
  const { sessions, activeSessionId, createSession, loadSession, deleteSession } = useChatHistory();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleNew = () => {
    createSession('rag');
    navigate('/chat');
  };

  const handleLoad = (id) => {
    loadSession(id);
    navigate('/chat');
  };

  const filtered = query.trim()
    ? sessions.filter((s) => s.title.toLowerCase().includes(query.toLowerCase()))
    : sessions;

  const grouped = groupSessions(filtered);
  const isSearching = query.trim().length > 0;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <SidebarSectionTitle>Chat History</SidebarSectionTitle>
        <button type="button" className={styles.newBtn} onClick={handleNew} aria-label="New chat">
          +
        </button>
      </div>

      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>⌕</span>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search conversations…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button type="button" className={styles.searchClear} onClick={() => setQuery('')} aria-label="Clear search">
            ×
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>
          {isSearching ? 'No conversations match.' : 'No conversations yet.'}
        </p>
      ) : (
        <ul className={styles.list}>
          {isSearching ? (
            filtered.map((s) => (
              <SessionItem
                key={s.id}
                session={s}
                active={s.id === activeSessionId}
                onLoad={handleLoad}
                onDelete={deleteSession}
              />
            ))
          ) : (
            <>
              <Section label="Today" sessions={grouped.today} activeId={activeSessionId} onLoad={handleLoad} onDelete={deleteSession} />
              <Section label="Yesterday" sessions={grouped.yesterday} activeId={activeSessionId} onLoad={handleLoad} onDelete={deleteSession} />
              <Section label="Past 7 days" sessions={grouped.week} activeId={activeSessionId} onLoad={handleLoad} onDelete={deleteSession} />
              <Section label="Older" sessions={grouped.older} activeId={activeSessionId} onLoad={handleLoad} onDelete={deleteSession} />
            </>
          )}
        </ul>
      )}
    </div>
  );
};

export default SidebarChatHistory;
