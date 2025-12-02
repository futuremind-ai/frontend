import { useState } from 'react';
import Header from './Header.jsx';
import SidebarSearchHistory from './SidebarSearchHistory.jsx';
import SidebarQuickActions from './SidebarQuickActions.jsx';
import CollapsibleToggleButton from './CollapsibleToggleButton.jsx';
import { SearchHistoryProvider } from '../../store/SearchHistoryContext.jsx';
import styles from './ShellLayout.module.css';

const ShellLayout = ({ children }) => {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  return (
    <SearchHistoryProvider>
      <div className={styles.appShell}>
        <Header
          onToggleLeft={() => setLeftOpen((open) => !open)}
          onToggleRight={() => setRightOpen((open) => !open)}
        />
        <div className={styles.contentRow}>
          <aside className={`${styles.side} ${leftOpen ? styles.sideOpen : styles.sideClosed}`}>
            <SidebarSearchHistory />
          </aside>

          <main className={styles.mainArea}>{children}</main>

          <aside className={`${styles.side} ${rightOpen ? styles.sideOpen : styles.sideClosed}`}>
            <SidebarQuickActions />
          </aside>
        </div>

        <CollapsibleToggleButton
          position="left"
          open={leftOpen}
          onClick={() => setLeftOpen((open) => !open)}
        />
        <CollapsibleToggleButton
          position="right"
          open={rightOpen}
          onClick={() => setRightOpen((open) => !open)}
        />
      </div>
    </SearchHistoryProvider>
  );
};

export default ShellLayout;
