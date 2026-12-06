import { List, Tag, Typography } from 'antd';
import { ASSESSMENT_COPY, ASSESSMENT_RESULT_TAG, ASSESSMENT_STAGES, STAGE_LABEL } from '@/domain/constant';
import { formatDate, formatDateTime } from '@/domain/format';
import { AssessedCandidate, CandidateNote } from '@/domain/interface';

const verifiedByText = (candidate: AssessedCandidate, verifiedAt: string): string => {
  const date = formatDate(verifiedAt);

  if (candidate.verifiedByTrainer) return ASSESSMENT_COPY.verifiedBy(candidate.verifiedByTrainer.name, date);

  return candidate.verifiedByUpload ? ASSESSMENT_COPY.verifiedByUpload(date) : ASSESSMENT_COPY.verifiedOn(date);
};

/** The L1–L3 results of one candidate, then who verified them; shared by the trainer profile and the admin results drawer. */
export const AssessmentStageList = ({ candidate }: { candidate: AssessedCandidate }) => (
  <>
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
                  : ASSESSMENT_COPY.notTaken
              }
            />
            {assessment && <Tag color={ASSESSMENT_RESULT_TAG[assessment.result].color}>{ASSESSMENT_RESULT_TAG[assessment.result].label}</Tag>}
          </List.Item>
        );
      }}
    />
    {candidate.verifiedAt && (
      <Typography.Paragraph type="secondary" style={{ margin: '12px 0 0' }}>
        {verifiedByText(candidate, candidate.verifiedAt)}
      </Typography.Paragraph>
    )}
  </>
);

export const CandidateNoteList = ({ notes, loading = false }: { notes: CandidateNote[]; loading?: boolean }) => (
  <List
    style={{ marginTop: 12 }}
    loading={loading}
    dataSource={notes}
    locale={{ emptyText: ASSESSMENT_COPY.noNotes }}
    renderItem={note => (
      <List.Item>
        <List.Item.Meta title={`${note.trainer.name} · ${formatDateTime(note.createdAt)}`} description={note.body} />
      </List.Item>
    )}
  />
);
