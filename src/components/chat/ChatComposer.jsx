import { useState } from 'react';
import { useSearchHistory } from '../../store/SearchHistoryContext.jsx';
import styles from './ChatComposer.module.css';

const ChatComposer = ({ onSubmit }) => {
  const [value, setValue] = useState('');
  const { addEntry } = useSearchHistory();

  const handleSend = (event) => {
    event.preventDefault();
    if (!value.trim()) return;
    const trimmed = value.trim();
    onSubmit?.(trimmed);
    addEntry(trimmed);
    setValue('');
  };

  return (
    <form className={styles.composer} onSubmit={handleSend}>
      <input
        className={styles.input}
        placeholder="Ask anything..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.iconButton} title="Upload file">
          📎
        </button>
        <button type="button" className={styles.iconButton} title="Voice input">
          🎤
        </button>
        <button type="submit" className={styles.sendButton}>
          Send
        </button>
      </div>
    </form>
  );
};

export default ChatComposer;
