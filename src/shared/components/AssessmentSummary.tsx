import { Flex, Tag, Tooltip } from 'antd';
import { ASSESSMENT_RESULT_TAG, ASSESSMENT_STAGES, PROGRESS_TAG, STAGE_LABEL } from '@/domain/constant';
import { AssessedCandidate } from '@/domain/interface';

/** One small tag per recorded L1–L3 result, after the stage tag unless the page already shows the candidate's status. */
export const AssessmentSummary = ({ candidate, withProgress }: { candidate: AssessedCandidate; withProgress: boolean }) => (
  <Flex vertical align="flex-start" gap={6}>
    {withProgress && <Tag color={PROGRESS_TAG[candidate.progress].color}>{PROGRESS_TAG[candidate.progress].label}</Tag>}
    <Flex gap={4} wrap>
      {ASSESSMENT_STAGES.map(stage => {
        const assessment = candidate.assessments.find(item => item.stage === stage);

        if (!assessment) return null;

        return (
          <Tooltip key={stage} title={`${STAGE_LABEL[stage]} · ${assessment.trainer.name}${assessment.comments ? ` · ${assessment.comments}` : ''}`}>
            <Tag color={ASSESSMENT_RESULT_TAG[assessment.result].color}>{`${stage.toUpperCase()} ${ASSESSMENT_RESULT_TAG[assessment.result].label}`}</Tag>
          </Tooltip>
        );
      })}
    </Flex>
  </Flex>
);
