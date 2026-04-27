import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { addDays, parseIcs, startOfWeek } from '../utils/icsParser.js';
import { loadStoredJson, loadStoredString, saveStoredJson, saveStoredString } from '../utils/storage.js';

const URL_KEY = 'fm-timetable-url';
const EVENTS_KEY = 'fm-timetable-events';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const TimetableContext = createContext(null);

export const TimetableProvider = ({ children }) => {
  const [icsUrl, setIcsUrlState] = useState(() => loadStoredString(URL_KEY));
  const [events, setEvents] = useState(() => loadStoredJson(EVENTS_KEY, [], (storedEvents) => storedEvents.map((event) => ({
    ...event,
    start: new Date(event.start),
    end: new Date(event.end),
  }))));
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const activeUrlRef = useRef(icsUrl);

  const refresh = useCallback(async (url) => {
    const target = url || activeUrlRef.current;
    if (!target) return;
    setStatus('loading');
    setError(null);
    try {
      const res = await fetch(`/api/ics?url=${encodeURIComponent(target)}`);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }
      const raw = await res.text();
      const parsed = parseIcs(raw);
      setEvents(parsed);
      saveStoredJson(EVENTS_KEY, parsed);
      setStatus('idle');
    } catch (err) {
      setError(err.message || 'Failed to load feed');
      setStatus('error');
    }
  }, []);

  const setIcsUrl = useCallback(
    (url) => {
      const trimmed = url?.trim() || null;
      setIcsUrlState(trimmed);
      activeUrlRef.current = trimmed;
      saveStoredString(URL_KEY, trimmed);
      if (trimmed) {
        setEvents([]);
        refresh(trimmed);
      }
    },
    [refresh],
  );

  const clearIcsUrl = useCallback(() => {
    setIcsUrlState(null);
    activeUrlRef.current = null;
    saveStoredString(URL_KEY, null);
    setEvents([]);
    saveStoredJson(EVENTS_KEY, []);
    setStatus('idle');
    setError(null);
  }, []);

  useEffect(() => {
    if (icsUrl) refresh(icsUrl);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const getWeekLessons = useCallback(
    (weekMonday) => {
      const start = new Date(weekMonday);
      start.setHours(0, 0, 0, 0);
      const end = addDays(start, 5);
      const result = Object.fromEntries(DAYS.map((d) => [d, []]));
      for (const evt of events) {
        if (evt.start >= start && evt.start < end) {
          const dayIndex = evt.start.getDay();
          const dayName = DAYS[dayIndex - 1];
          if (dayName) result[dayName].push(evt);
        }
      }
      return result;
    },
    [events],
  );

  const getNextLesson = useCallback(
    (now = new Date()) => events.find((e) => e.end > now) || null,
    [events],
  );

  const value = useMemo(
    () => ({
      icsUrl,
      events,
      status,
      error,
      setIcsUrl,
      clearIcsUrl,
      refresh,
      getWeekLessons,
      getNextLesson,
      startOfWeek,
      addDays,
    }),
    [icsUrl, events, status, error, setIcsUrl, clearIcsUrl, refresh, getWeekLessons, getNextLesson],
  );

  return <TimetableContext.Provider value={value}>{children}</TimetableContext.Provider>;
};

export const useTimetable = () => useContext(TimetableContext);
