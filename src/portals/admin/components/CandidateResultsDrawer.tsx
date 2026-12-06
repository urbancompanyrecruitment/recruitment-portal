import { useQuery } from '@tanstack/react-query';
import { Drawer, List, Tag, Typography } from 'antd';
import { listCandidateNotes } from '@/api/assessments';
import { QUERY_KEY } from '@/api/constant';
import { ASSESSMENT_RESULT_TAG, ASSESSMENT_STAGES, STAGE_LABEL } from '@/domain/constant';
import { formatDate, formatDateTime } from '@/domain/format';
import { AssessedCandidate } from '@/domain/interface';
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
          <List
            dataSource={ASSESSMENT_STAGES}
            renderItem={stage => {
              const assessment = candidate.assessments.find(item => item.stage === stage);

              return (
                <List.Item>
                  <List.Item.Meta
                    title={STAGE_LABEL[stage]}
                    description={
                      assessment
                        ? `${assessment.trainer.name} · ${formatDateTime(assessment.assessedAt)}${assessment.comments ? ` · ${assessment.comments}` : ''}`
                        : RESULTS_DRAWER.notTaken
                    }
                  />
                  {assessment && <Tag color={ASSESSMENT_RESULT_TAG[assessment.result].color}>{ASSESSMENT_RESULT_TAG[assessment.result].label}</Tag>}
                </List.Item>
              );
            }}
          />
          {candidate.verifiedAt && (
            <Typography.Paragraph type="secondary">
              {candidate.verifiedByTrainer
                ? RESULTS_DRAWER.verifiedBy(candidate.verifiedByTrainer.name, formatDate(candidate.verifiedAt))
                : RESULTS_DRAWER.verifiedByUpload(formatDate(candidate.verifiedAt))}
            </Typography.Paragraph>
          )}
          <Typography.Title level={5}>{RESULTS_DRAWER.notesTitle}</Typography.Title>
          <List
            loading={notes.isLoading}
            dataSource={notes.data ?? []}
            locale={{ emptyText: RESULTS_DRAWER.noNotes }}
            renderItem={note => (
              <List.Item>
                <List.Item.Meta title={`${note.trainer.name} · ${formatDateTime(note.createdAt)}`} description={note.body} />
              </List.Item>
            )}
          />
        </>
      )}
    </Drawer>
  );
};
