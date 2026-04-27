import InfoCardGrid from '../components/common/InfoCardGrid.jsx';
import PageSection from '../components/common/PageSection.jsx';

const resources = [
  {
    title: 'Science Revision Pack',
    description: 'Practice questions, mark schemes, and topic summaries curated by the FutureMind team.',
  },
  {
    title: 'English Essay Toolkit',
    description: 'Structure templates, exemplar essays, and language analysis prompts.',
  },
  {
    title: 'Maths Dr Frost Playlist',
    description: 'Targeted problem sets for Algebra, Calculus, and Mechanics.',
  },
];

const RevisionResourcesPage = () => (
  <PageSection
    title="Revision Resources"
    intro="Hand-picked materials to help you prepare for assessments efficiently."
  >
    <InfoCardGrid items={resources} actionLabel="Open resource" />
  </PageSection>
);

export default RevisionResourcesPage;
