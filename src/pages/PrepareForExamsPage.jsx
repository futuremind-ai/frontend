import InfoCardGrid from '../components/common/InfoCardGrid.jsx';
import PageSection from '../components/common/PageSection.jsx';

const tips = [
  {
    title: 'Map your revision plan',
    description: 'Break your subjects into topics and assign each to a free slot in your calendar.',
  },
  {
    title: 'Mix active recall',
    description: 'Use flashcards, quizzes, or teach a friend to solidify understanding.',
  },
  {
    title: 'Schedule breaks',
    description: 'FutureMind recommends 45-minute focus blocks with 10-minute breaks.',
  },
];

const PrepareForExamsPage = () => (
  <PageSection
    title="Prepare for Exams"
    intro="FutureMind can help organise your schedule while these quick wins boost your revision."
  >
    <InfoCardGrid items={tips} />
  </PageSection>
);

export default PrepareForExamsPage;
