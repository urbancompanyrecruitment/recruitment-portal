import { useQuery } from '@tanstack/react-query';
import { Alert, Button, Card, Col, Descriptions, Flex, Form, Input, List, Modal, Radio, Row, Spin, Tag, Typography } from 'antd';
import { useParams } from 'react-router-dom';
import { addCandidateNote, confirmUcVerified, getTrainerCandidate, recordAssessment } from '@/api/assessments';
import { QUERY_KEY } from '@/api/constant';
import { useInterviewCities } from '@/api/hooks';
import { AssessmentInput } from '@/api/interface';
import { ASSESSMENT_RESULT_TAG, ASSESSMENT_STAGES, COOKING_FREQUENCY_LABEL, PROGRESS_TAG, SOURCE_LABEL, STAGE_LABEL } from '@/domain/constant';
import { formatDate, formatDateTime, formatLocation } from '@/domain/format';
import { AssessmentResult, CandidateProfile, CandidateProgress, UserRole } from '@/domain/interface';
import { findCity, formatCandidateSlot, parseSlotId } from '@/domain/slot';
import { useSessionUser } from '@/shared/auth/session';
import { PageHeader } from '@/shared/components/ui';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { NO_SLOT, PROFILE, TRAINER_BASE_PATH, TRAINER_MESSAGE, TRAINER_ROUTE, UNASSIGNED } from '../constant';
import { AssessmentFormValues, NoteFormValues } from '../interface';

const yesNo = (value: boolean): string => (value ? 'Yes' : 'No');

const nextStageOf = (candidate: CandidateProfile) =>
  candidate.progress === CandidateProgress.AwaitingL1 || candidate.progress === CandidateProgress.AwaitingL2 || candidate.progress === CandidateProgress.AwaitingL3
    ? ASSESSMENT_STAGES.find(stage => !candidate.assessments.some(item => item.stage === stage))
    : undefined;

export const CandidateProfilePage = () => {
  const { candidateId = '' } = useParams();
  const trainer = useSessionUser(UserRole.Trainer);
  const [assessmentForm] = Form.useForm<AssessmentFormValues>();
  const [noteForm] = Form.useForm<NoteFormValues>();
  const { data: cities = [] } = useInterviewCities();
  const { data: candidate, isLoading, error } = useQuery({
    queryKey: QUERY_KEY.trainerCandidate(candidateId),
    queryFn: () => getTrainerCandidate(candidateId),
  });
  const saveResult = useAppMutation((input: AssessmentInput) => recordAssessment(candidateId, input), TRAINER_MESSAGE.resultSaved);
  const verify = useAppMutation(() => confirmUcVerified(candidateId), TRAINER_MESSAGE.verified);
  const addNote = useAppMutation((body: string) => addCandidateNote(candidateId, body), TRAINER_MESSAGE.noteAdded);

  if (isLoading) return <Spin />;

  if (!candidate) return <Alert type="error" showIcon title={error?.message} />;

  const isAssignedToMe = candidate.assignedTrainer?.id === trainer.id;
  const nextStage = nextStageOf(candidate);
  const city = findCity(cities, candidate.interviewCity);
  const slot = candidate.slotId ? parseSlotId(candidate.slotId, city?.timeZone) : undefined;

  const submitResult = ({ result, comments }: AssessmentFormValues) => {
    if (!nextStage) return;

    const save = () => saveResult.mutate({ stage: nextStage, result, comments: comments?.trim() || undefined }, { onSuccess: () => assessmentForm.resetFields() });

    if (result === AssessmentResult.Passed) return save();

    Modal.confirm({ title: PROFILE.failConfirmTitle, content: PROFILE.failConfirmNote, okText: PROFILE.failConfirmOk, okButtonProps: { danger: true }, onOk: save });
  };

  return (
    <>
      <PageHeader
        back={{ to: `${TRAINER_BASE_PATH}/${TRAINER_ROUTE.candidates}`, label: PROFILE.back }}
        title={candidate.name}
        subtitle={<Tag color={PROGRESS_TAG[candidate.progress].color}>{PROGRESS_TAG[candidate.progress].label}</Tag>}
      />
      <Row gutter={[18, 18]}>
        <Col xs={24} lg={10}>
          <Card title={PROFILE.detailsTitle} style={{ height: '100%' }}>
            <Descriptions
              column={1}
              colon={false}
              size="small"
              items={[
                { key: 'primary', label: 'Primary mobile', children: candidate.primaryPhone },
                { key: 'singapore', label: 'Singapore mobile', children: candidate.singaporePhone ?? 'Not shared yet' },
                { key: 'slot', label: 'Interview', children: slot ? `${city?.centre ?? slot.cityKey} · ${formatCandidateSlot(slot)}` : NO_SLOT },
                { key: 'trainer', label: 'Assigned trainer', children: candidate.assignedTrainer?.name ?? UNASSIGNED },
                { key: 'location', label: 'Current location', children: formatLocation(candidate) },
                { key: 'nationality', label: 'Nationality', children: candidate.nationality },
                { key: 'age', label: 'Age', children: `${candidate.age} years` },
                { key: 'source', label: 'Source', children: SOURCE_LABEL[candidate.source] },
                { key: 'cooking', label: 'Cooking in previous work', children: COOKING_FREQUENCY_LABEL[candidate.cookingFrequency] },
                { key: 'deep', label: 'Deep-cleaning experience', children: yesNo(candidate.deepCleaningExperience) },
                { key: 'dogs', label: 'Comfortable around dogs', children: yesNo(candidate.comfortableWithDogs) },
                { key: 'registered', label: 'Registered on', children: formatDate(candidate.createdAt) },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={14}>
          <Flex vertical gap={18}>
            <Card title={PROFILE.assessmentsTitle}>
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
                            : PROFILE.notTaken
                        }
                      />
                      {assessment && <Tag color={ASSESSMENT_RESULT_TAG[assessment.result].color}>{ASSESSMENT_RESULT_TAG[assessment.result].label}</Tag>}
                    </List.Item>
                  );
                }}
              />
              {nextStage && !isAssignedToMe && <Alert type="info" showIcon title={PROFILE.notAssignedNote} style={{ marginTop: 12 }} />}
              {nextStage && isAssignedToMe && (
                <Form form={assessmentForm} layout="vertical" requiredMark={false} onFinish={submitResult} style={{ marginTop: 12 }}>
                  <Typography.Title level={5}>{STAGE_LABEL[nextStage]}</Typography.Title>
                  <Form.Item name="result" label={PROFILE.resultLabel} rules={[{ required: true, message: PROFILE.resultLabel }]}>
                    <Radio.Group
                      optionType="button"
                      buttonStyle="solid"
                      options={Object.values(AssessmentResult).map(value => ({ value, label: ASSESSMENT_RESULT_TAG[value].label }))}
                    />
                  </Form.Item>
                  <Form.Item name="comments" label={PROFILE.commentsLabel}>
                    <Input.TextArea rows={2} maxLength={1000} placeholder={PROFILE.commentsPlaceholder} />
                  </Form.Item>
                  <Button type="primary" htmlType="submit" loading={saveResult.isPending}>
                    {PROFILE.save}
                  </Button>
                </Form>
              )}
              {candidate.progress === CandidateProgress.AwaitingVerification && (
                <Alert
                  type={isAssignedToMe ? 'success' : 'info'}
                  showIcon
                  style={{ marginTop: 12 }}
                  title={PROFILE.verifyTitle}
                  description={isAssignedToMe ? PROFILE.verifyNote : PROFILE.notAssignedNote}
                  action={
                    isAssignedToMe && (
                      <Button type="primary" loading={verify.isPending} onClick={() => verify.mutate(undefined)}>
                        {PROFILE.verify}
                      </Button>
                    )
                  }
                />
              )}
              {candidate.verifiedAt && (
                <Typography.Paragraph type="secondary" style={{ margin: '12px 0 0' }}>
                  {candidate.verifiedByTrainer
                    ? PROFILE.verifiedBy(candidate.verifiedByTrainer.name, formatDate(candidate.verifiedAt))
                    : PROFILE.verifiedByUpload(formatDate(candidate.verifiedAt))}
                </Typography.Paragraph>
              )}
            </Card>
            <Card title={PROFILE.notesTitle}>
              <Form
                form={noteForm}
                layout="vertical"
                requiredMark={false}
                onFinish={({ body }: NoteFormValues) => addNote.mutate(body.trim(), { onSuccess: () => noteForm.resetFields() })}
              >
                <Form.Item name="body" rules={[{ required: true, whitespace: true, message: PROFILE.notePlaceholder }]}>
                  <Input.TextArea rows={2} maxLength={2000} placeholder={PROFILE.notePlaceholder} aria-label={PROFILE.notesTitle} />
                </Form.Item>
                <Button htmlType="submit" loading={addNote.isPending}>
                  {PROFILE.addNote}
                </Button>
              </Form>
              <List
                style={{ marginTop: 12 }}
                dataSource={candidate.notes}
                locale={{ emptyText: PROFILE.noNotes }}
                renderItem={note => (
                  <List.Item>
                    <List.Item.Meta title={`${note.trainer.name} · ${formatDateTime(note.createdAt)}`} description={note.body} />
                  </List.Item>
                )}
              />
            </Card>
          </Flex>
        </Col>
      </Row>
    </>
  );
};
