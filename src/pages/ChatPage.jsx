import ChatContainer from '../components/chat/ChatContainer.jsx';
import ChatComposer from '../components/chat/ChatComposer.jsx';
import styles from './ChatPage.module.css';

const sampleConversation = [
  { id: 'u1', role: 'user', message: 'Tell me the first 20 digits of e.' },
  { id: 'a1', role: 'assistant', message: 'Sure! The first 20 digits are 2.71828182845904523536.' },
];

const ChatPage = () => (
  <section className={styles.chatPage}>
    <ChatContainer conversation={sampleConversation} />
    <ChatComposer />
  </section>
);

export default ChatPage;
