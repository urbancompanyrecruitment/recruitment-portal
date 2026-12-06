import { useQuery } from '@tanstack/react-query';
import { Alert, Card, DatePicker, Flex, Switch, Table, TableColumnsType, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { listTrainerCandidates } from '@/api/assessments';
import { QUERY_KEY } from '@/api/constant';
import { useInterviewCities } from '@/api/hooks';
import { DAY_DATE_FORMAT, INTERVIEW_TIME_ZONE, PROGRESS_TAG } from '@/domain/constant';
import { toIsoDate } from '@/domain/format';
import { PartnerCountry, UserRole } from '@/domain/interface';
import { formatTimeZone, parseSlotId, todayIn } from '@/domain/slot';
import { useSessionUser } from '@/shared/auth/session';
import { TABLE_SCROLL } from '@/shared/components/constant';
import { Notice, PageHeader } from '@/shared/components/ui';
import { SCHEDULE_PAGE, trainerCandidatePath, UNASSIGNED } from '../constant';
import { ScheduledCandidate } from '../interface';

export const SchedulePage = () => {
  const trainer = useSessionUser(UserRole.Trainer);
  const isOverseas = trainer.trainerCountry === PartnerCountry.Others;
  const { data: cities = [] } = useInterviewCities(trainer.trainerCountry);
  const centres = isOverseas ? [] : cities;
  const [pickedDate, setPickedDate] = useState<string>();
  const [mineOnly, setMineOnly] = useState(false);
  const date = pickedDate ?? todayIn(centres[0]?.timeZone ?? INTERVIEW_TIME_ZONE);
  const filters = { from: date, to: date, trainerId: mineOnly ? trainer.id : undefined };
  const { data: candidates = [], isLoading, error } = useQuery({
    queryKey: QUERY_KEY.trainerCandidates(trainer.id, filters),
    queryFn: () => listTrainerCandidates(filters),
    enabled: !isOverseas,
  });

  const scheduled: ScheduledCandidate[] = candidates.flatMap(candidate => {
    const slot = candidate.slotId ? parseSlotId(candidate.slotId) : undefined;

    return slot ? [{ candidate, slot }] : [];
  });

  const columns: TableColumnsType<ScheduledCandidate> = [
    { title: 'Time', key: 'time', render: (_, { slot }) => slot.time },
    {
      title: 'Candidate',
      key: 'candidate',
      render: (_, { candidate }) => (
        <>
          <Link to={trainerCandidatePath(candidate.id)}>
            <Typography.Text strong>{candidate.name}</Typography.Text>
          </Link>
          <div className="muted small">{candidate.nationality}</div>
        </>
      ),
    },
    {
      title: 'Stage',
      key: 'stage',
      render: (_, { candidate }) => <Tag color={PROGRESS_TAG[candidate.progress].color}>{PROGRESS_TAG[candidate.progress].label}</Tag>,
    },
    {
      title: 'Assigned trainer',
      key: 'trainer',
      render: (_, { candidate }) =>
        candidate.assignedTrainer ? candidate.assignedTrainer.name : <span className="muted">{UNASSIGNED}</span>,
    },
  ];

  return (
    <>
      <PageHeader
        title={SCHEDULE_PAGE.title}
        subtitle={SCHEDULE_PAGE.subtitle}
        extra={
          !isOverseas && (
            <Flex gap={16} align="center" wrap>
              <DatePicker
                aria-label={SCHEDULE_PAGE.dateLabel}
                allowClear={false}
                value={dayjs(date)}
                format={DAY_DATE_FORMAT}
                onChange={value => setPickedDate(toIsoDate(value))}
              />
              <Flex gap={8} align="center">
                <Switch checked={mineOnly} onChange={setMineOnly} aria-label={SCHEDULE_PAGE.mineOnly} />
                <span>{SCHEDULE_PAGE.mineOnly}</span>
              </Flex>
            </Flex>
          )
        }
      />
      {error && <Alert type="error" showIcon title={error.message} style={{ marginBottom: 18 }} />}
      {isOverseas ? (
        <Notice>{SCHEDULE_PAGE.noCentre}</Notice>
      ) : (
        <Flex vertical gap={18}>
          {centres.map(centre => (
            <Card key={centre.key} title={`${centre.centre} · ${formatTimeZone(centre.timeZone)}`} extra={<span className="muted small">{centre.address}</span>} styles={{ body: { padding: 0 } }}>
              <Table
                rowKey={row => row.candidate.id}
                columns={columns}
                dataSource={scheduled
                  .filter(row => row.slot.cityKey === centre.key)
                  .toSorted((a, b) => a.slot.time.localeCompare(b.slot.time))}
                loading={isLoading}
                pagination={false}
                scroll={TABLE_SCROLL}
                locale={{ emptyText: error ? ' ' : SCHEDULE_PAGE.empty }}
              />
            </Card>
          ))}
        </Flex>
      )}
    </>
  );
};
