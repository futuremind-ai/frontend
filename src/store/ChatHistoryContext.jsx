import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { loadStoredJson, saveStoredJson } from '../utils/storage.js';

const STORAGE_KEY = 'fm-chat-sessions';
const MAX_SESSIONS = 100;

const ChatHistoryContext = createContext(null);

export const ChatHistoryProvider = ({ children }) => {
  const [sessions, setSessions] = useState(() => loadStoredJson(STORAGE_KEY, []));
  const [activeSessionId, setActiveSessionId] = useState(null);

  const createSession = useCallback((mode = 'rag') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const session = {
      id,
      title: 'New conversation',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      mode,
      messages: [],
    };
    setSessions((prev) => {
      const next = [session, ...prev].slice(0, MAX_SESSIONS);
      saveStoredJson(STORAGE_KEY, next);
      return next;
    });
    setActiveSessionId(id);
    return session;
  }, []);

  const loadSession = useCallback((id) => {
    setActiveSessionId(id);
  }, []);

  const updateSession = useCallback((id, messages, mode) => {
    setSessions((prev) => {
      const next = prev.map((s) => {
        if (s.id !== id) return s;
        const firstUserMsg = messages.find((m) => m.role === 'user');
        const title = firstUserMsg
          ? firstUserMsg.message.slice(0, 60) + (firstUserMsg.message.length > 60 ? '…' : '')
          : s.title;
        return { ...s, title, messages, mode: mode ?? s.mode, updatedAt: Date.now() };
      });
      saveStoredJson(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const deleteSession = useCallback((id) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      saveStoredJson(STORAGE_KEY, next);
      return next;
    });
    setActiveSessionId((current) => (current === id ? null : current));
  }, []);

  const value = useMemo(
    () => ({ sessions, activeSessionId, createSession, loadSession, updateSession, deleteSession }),
    [sessions, activeSessionId, createSession, loadSession, updateSession, deleteSession]
  );

  return <ChatHistoryContext.Provider value={value}>{children}</ChatHistoryContext.Provider>;
};

export const useChatHistory = () => useContext(ChatHistoryContext);
