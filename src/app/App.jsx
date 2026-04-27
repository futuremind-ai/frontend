import { Routes, Route, Navigate } from 'react-router-dom';
import ShellLayout from '../components/layout/ShellLayout.jsx';
import ChatPage from '../pages/ChatPage.jsx';
import CalendarPage from '../pages/CalendarPage.jsx';
import TravelHelperPage from '../pages/TravelHelperPage.jsx';
import PrepareForExamsPage from '../pages/PrepareForExamsPage.jsx';
import RevisionResourcesPage from '../pages/RevisionResourcesPage.jsx';
import RevisionWebsitesPage from '../pages/RevisionWebsitesPage.jsx';
import ChatKitPage from '../pages/ChatKitPage.jsx';

const App = () => (
  <Routes>
    {/* Bare ChatKit embeds — no shell */}
    <Route path="/a" element={<ChatKitPage variant="a" />} />
    <Route path="/b" element={<ChatKitPage variant="b" />} />

    {/* Full React shell */}
    <Route
      path="*"
      element={
        <ShellLayout>
          <Routes>
            <Route index element={<Navigate to="/chat" replace />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/travel-helper" element={<TravelHelperPage />} />
            <Route path="/prepare-for-exams" element={<PrepareForExamsPage />} />
            <Route path="/revision-resources" element={<RevisionResourcesPage />} />
            <Route path="/revision-websites" element={<RevisionWebsitesPage />} />
            <Route path="*" element={<Navigate to="/chat" replace />} />
          </Routes>
        </ShellLayout>
      }
    />
  </Routes>
);

export default App;
