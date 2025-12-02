import styles from './ChatContainer.module.css';

const ChatBubble = ({ role, message }) => (
  <div className={`${styles.bubble} ${role === 'user' ? styles.user : styles.assistant}`}>
    <div className={styles.avatar}>{role === 'user' ? '🙂' : '🤖'}</div>
    <p>{message}</p>
  </div>
);

const ChatContainer = ({ conversation = [] }) => (
  <div className={styles.chatWindow}>
    {conversation.map((item) => (
      <ChatBubble key={item.id} role={item.role} message={item.message} />
    ))}
  </div>
);

export default ChatContainer;
