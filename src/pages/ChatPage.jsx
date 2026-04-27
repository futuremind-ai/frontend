import { useEffect, useRef, useState } from 'react';
import SegmentedTabs from '../components/common/SegmentedTabs.jsx';
import { useChatHistory } from '../store/ChatHistoryContext.jsx';
import ChatContainer from '../components/chat/ChatContainer.jsx';
import ChatComposer from '../components/chat/ChatComposer.jsx';
import styles from './ChatPage.module.css';

const MODE_OPTIONS = [
  { value: 'rag', label: 'Assistant A · RAG' },
  { value: 'finetune', label: 'Assistant B · Fine-tuned' },
];

const ChatPage = () => {
  const [mode, setMode] = useState('rag');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const { sessions, activeSessionId, createSession, updateSession } = useChatHistory();
  const loadedIdRef = useRef(null);

  useEffect(() => {
    if (!activeSessionId) {
      createSession('rag');
      return;
    }
    if (activeSessionId === loadedIdRef.current) return;

    const session = sessions.find((s) => s.id === activeSessionId);
    if (session) {
      setMessages(session.messages);
      setMode(session.mode);
    }
    loadedIdRef.current = activeSessionId;
  }, [activeSessionId, sessions]);

  const handleSend = async (text) => {
    const userMsg = { id: Date.now().toString(), role: 'user', message: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role, content: m.message }));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history, mode }),
      });

      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();

      const withReply = [
        ...nextMessages,
        { id: (Date.now() + 1).toString(), role: 'assistant', message: data.message },
      ];
      setMessages(withReply);
      if (activeSessionId) updateSession(activeSessionId, withReply, mode);
    } catch {
      const withError = [
        ...nextMessages,
        { id: (Date.now() + 1).toString(), role: 'assistant', message: 'Sorry, something went wrong. Please try again.' },
      ];
      setMessages(withError);
      if (activeSessionId) updateSession(activeSessionId, withError, mode);
    } finally {
      setLoading(false);
    }
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (activeSessionId) updateSession(activeSessionId, messages, newMode);
  };

  return (
    <section className={styles.chatPage}>
      <SegmentedTabs options={MODE_OPTIONS} value={mode} onChange={handleModeChange} tone="dark" />
      <ChatContainer conversation={messages} loading={loading} />
      <ChatComposer onSubmit={handleSend} disabled={loading} />
    </section>
  );
};

export default ChatPage;
