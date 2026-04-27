import InfoCardGrid from '../components/common/InfoCardGrid.jsx';
import PageSection from '../components/common/PageSection.jsx';

const websites = [
  { name: 'BBC Bitesize', description: 'Concise topic summaries and quizzes tailored to UK curricula.' },
  { name: 'Seneca Learning', description: 'Adaptive revision courses that track progress automatically.' },
  { name: 'Physics & Maths Tutor', description: 'Past papers, mark schemes, and revision notes for STEM subjects.' },
];

const RevisionWebsitesPage = () => (
  <PageSection
    title="Revision Websites"
    intro="Trusted platforms recommended by teachers and older students."
  >
    <InfoCardGrid items={websites} titleKey="name" actionLabel="Visit website" />
  </PageSection>
);

export default RevisionWebsitesPage;
