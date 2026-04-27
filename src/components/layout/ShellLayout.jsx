import { useState } from 'react';
import { ChatHistoryProvider } from '../../store/ChatHistoryContext.jsx';
import { TimetableProvider } from '../../store/TimetableContext.jsx';
import Header from './Header.jsx';
import SidebarChatHistory from './SidebarChatHistory.jsx';
import SidebarQuickActions from './SidebarQuickActions.jsx';
import CollapsibleToggleButton from './CollapsibleToggleButton.jsx';
import styles from './ShellLayout.module.css';

const ShellLayout = ({ children }) => {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  return (
    <ChatHistoryProvider>
    <TimetableProvider>
      <div className={styles.appShell}>
        <Header />
        <div className={styles.contentRow}>
          <div className={styles.leftGroup}>
            <aside
              className={`${styles.side} ${styles.leftSide} ${leftOpen ? styles.sideOpen : styles.sideClosed}`}
            >
              <SidebarChatHistory />
            </aside>
            <CollapsibleToggleButton position="left" open={leftOpen} onClick={() => setLeftOpen((open) => !open)} />
          </div>

          <main className={styles.mainArea}>{children}</main>

          <div className={styles.rightGroup}>
            <CollapsibleToggleButton position="right" open={rightOpen} onClick={() => setRightOpen((open) => !open)} />
            <aside
              className={`${styles.side} ${styles.rightSide} ${rightOpen ? styles.sideOpen : styles.sideClosed}`}
            >
              <SidebarQuickActions />
            </aside>
          </div>
        </div>
      </div>
    </TimetableProvider>
    </ChatHistoryProvider>
  );
};

export default ShellLayout;
