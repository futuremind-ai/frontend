import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './ChatContainer.module.css';

const ChatBubble = ({ role, message }) => (
  <div className={`${styles.bubble} ${role === 'user' ? styles.user : styles.assistant}`}>
    <div className={styles.avatar}>{role === 'user' ? '🙂' : '🤖'}</div>
    {role === 'assistant' ? (
      <div className={styles.markdown}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{message}</ReactMarkdown>
      </div>
    ) : (
      <p className={styles.userText}>{message}</p>
    )}
  </div>
);

const LoadingBubble = () => (
  <div className={`${styles.bubble} ${styles.assistant}`}>
    <div className={styles.avatar}>🤖</div>
    <p className={styles.loading}>
      <span />
      <span />
      <span />
    </p>
  </div>
);

const ChatContainer = ({ conversation = [], loading = false }) => (
  <div className={styles.chatOuter}>
    <div className={styles.chatWindow}>
      {conversation.length === 0 && !loading && (
        <p className={styles.empty}>Ask FutureMind anything about school life, your schedule, or revision.</p>
      )}
      {conversation.map((item) => (
        <ChatBubble key={item.id} role={item.role} message={item.message} />
      ))}
      {loading && <LoadingBubble />}
    </div>
  </div>
);

export default ChatContainer;
