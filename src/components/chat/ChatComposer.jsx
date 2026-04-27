import { useRef, useState } from 'react';
import styles from './ChatComposer.module.css';

const ChatComposer = ({ onSubmit, disabled }) => {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const resize = (el) => {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    resize(e.target);
  };

  const submit = () => {
    if (!value.trim() || disabled) return;
    onSubmit(value.trim());
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    submit();
  };

  return (
    <form className={styles.composer} onSubmit={handleFormSubmit}>
      <span className={styles.slash}>//</span>
      <textarea
        ref={textareaRef}
        className={styles.input}
        placeholder="Ask anything..."
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.iconButton} title="Upload file" disabled={disabled}>
          📎
        </button>
        <button type="button" className={styles.iconButton} title="Voice input" disabled={disabled}>
          🎤
        </button>
        <button type="submit" className={styles.sendButton} disabled={disabled || !value.trim()}>
          Send
        </button>
      </div>
    </form>
  );
};

export default ChatComposer;
