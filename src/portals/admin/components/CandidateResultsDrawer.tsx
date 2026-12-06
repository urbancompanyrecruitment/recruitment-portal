import { useQuery } from '@tanstack/react-query';
import { Drawer, Typography } from 'antd';
import { listCandidateNotes } from '@/api/assessments';
import { QUERY_KEY } from '@/api/constant';
import { AssessedCandidate } from '@/domain/interface';
import { AssessmentStageList, CandidateNoteList } from '@/shared/components/CandidateResults';
import { RESULTS_DRAWER } from '../constant';

export const CandidateResultsDrawer = ({ candidate, onClose }: { candidate?: AssessedCandidate; onClose: () => void }) => {
  const notes = useQuery({
    queryKey: QUERY_KEY.candidateNotes(candidate?.id ?? ''),
    queryFn: () => listCandidateNotes(candidate?.id ?? ''),
    enabled: Boolean(candidate),
  });

  return (
    <Drawer open={Boolean(candidate)} onClose={onClose} title={candidate && RESULTS_DRAWER.title(candidate.name)} size="large" destroyOnHidden>
      {candidate && (
        <>
          <Typography.Title level={5}>{RESULTS_DRAWER.assessmentsTitle}</Typography.Title>
          <AssessmentStageList candidate={candidate} />
          <Typography.Title level={5} style={{ marginTop: 24 }}>
            {RESULTS_DRAWER.notesTitle}
          </Typography.Title>
          <CandidateNoteList notes={notes.data ?? []} loading={notes.isLoading} />
        </>
      )}
    </Drawer>
  );
};
