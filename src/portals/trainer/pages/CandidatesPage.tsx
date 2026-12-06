import { DownloadOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Button, Card, DatePicker, Flex, Table, TableColumnsType, Typography } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { exportTrainerCandidatesCsv, listTrainerCandidates } from '@/api/assessments';
import { QUERY_KEY } from '@/api/constant';
import { useInterviewCities } from '@/api/hooks';
import { TrainerCandidateFilters } from '@/api/interface';
import { DATE_FORMAT, PROGRESS_OPTIONS } from '@/domain/constant';
import { formatLocation, toIsoDate } from '@/domain/format';
import { AssessedCandidate, PartnerCountry, UserRole } from '@/domain/interface';
import { findCity, formatSlotDay, parseSlotId } from '@/domain/slot';
import { useSessionUser } from '@/shared/auth/session';
import { AssessmentSummary } from '@/shared/components/AssessmentSummary';
import { TABLE_PAGINATION, TABLE_SCROLL } from '@/shared/components/constant';
import { FilterSelect, PageHeader, SearchBox } from '@/shared/components/ui';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { downloadTextFile } from '@/shared/utils/csv';
import { CANDIDATES_PAGE, NO_SLOT, TRACKER_FILE_NAME, trainerCandidatePath, UNASSIGNED } from '../constant';

export const CandidatesPage = () => {
  const trainer = useSessionUser(UserRole.Trainer);
  const { data: cities = [] } = useInterviewCities(trainer.trainerCountry);
  const centres = trainer.trainerCountry === PartnerCountry.Others ? [] : cities;
  const [filters, setFilters] = useState<TrainerCandidateFilters>({});
  const [search, setSearch] = useState('');
  const query = { ...filters, q: search.trim() || undefined };
  const { data: candidates = [], isLoading } = useQuery({
    queryKey: QUERY_KEY.trainerCandidates(trainer.id, query),
    queryFn: () => listTrainerCandidates(query),
  });
  const exportCsv = useAppMutation(() => exportTrainerCandidatesCsv(query));
  const trainerOptions = [
    ...new Map(candidates.flatMap(candidate => (candidate.assignedTrainer ? [[candidate.assignedTrainer.id, candidate.assignedTrainer.name]] : []))),
  ].map(([value, label]) => ({ value, label }));

  const columns: TableColumnsType<AssessedCandidate> = [
    {
      title: 'Candidate',
      key: 'candidate',
      render: (_, candidate) => (
        <>
          <Link to={trainerCandidatePath(candidate.id)}>
            <Typography.Text strong>{candidate.name}</Typography.Text>
          </Link>
          <div className="muted small">{`${candidate.nationality} · ${formatLocation(candidate)}`}</div>
        </>
      ),
    },
    {
      title: 'Interview',
      key: 'slot',
      render: (_, candidate) => {
        const city = findCity(cities, candidate.interviewCity);
        const slot = candidate.slotId ? parseSlotId(candidate.slotId, city?.timeZone) : undefined;

        if (!slot) return <span className="muted">{NO_SLOT}</span>;

        return (
          <>
            <div>{city?.centre ?? slot.cityKey}</div>
            <div className="muted small nowrap">{`${formatSlotDay(slot)} · ${slot.time}`}</div>
          </>
        );
      },
    },
    {
      title: 'Assigned trainer',
      key: 'trainer',
      render: (_, candidate) => candidate.assignedTrainer?.name ?? <span className="muted">{UNASSIGNED}</span>,
    },
    { title: 'Stage & results', key: 'progress', render: (_, candidate) => <AssessmentSummary candidate={candidate} withProgress /> },
  ];

  return (
    <>
      <PageHeader
        title={CANDIDATES_PAGE.title}
        subtitle={CANDIDATES_PAGE.subtitle}
        extra={
          <Button
            icon={<DownloadOutlined />}
            loading={exportCsv.isPending}
            disabled={!candidates.length}
            onClick={() => exportCsv.mutate(undefined, { onSuccess: csv => downloadTextFile(csv, TRACKER_FILE_NAME) })}
          >
            {CANDIDATES_PAGE.download}
          </Button>
        }
      />
      <Card
        title={CANDIDATES_PAGE.listTitle}
        styles={{ body: { padding: 0 } }}
        extra={<SearchBox value={search} onChange={setSearch} placeholder={CANDIDATES_PAGE.searchPlaceholder} label={CANDIDATES_PAGE.searchLabel} />}
      >
        <Flex gap={12} wrap className="list-filters">
          {centres.length > 0 && (
            <>
              <DatePicker.RangePicker
                aria-label={CANDIDATES_PAGE.dateRangeLabel}
                format={DATE_FORMAT}
                value={filters.from && filters.to ? [dayjs(filters.from), dayjs(filters.to)] : null}
                onChange={range =>
                  setFilters(current => ({
                    ...current,
                    from: range?.[0] ? toIsoDate(range[0]) : undefined,
                    to: range?.[1] ? toIsoDate(range[1]) : undefined,
                  }))
                }
              />
              <FilterSelect
                label={CANDIDATES_PAGE.centrePlaceholder}
                placeholder={CANDIDATES_PAGE.centrePlaceholder}
                value={filters.cityKey}
                options={centres.map(centre => ({ value: centre.key, label: centre.centre }))}
                onChange={cityKey => setFilters(current => ({ ...current, cityKey }))}
              />
            </>
          )}
          <FilterSelect
            label={CANDIDATES_PAGE.trainerPlaceholder}
            placeholder={CANDIDATES_PAGE.trainerPlaceholder}
            value={filters.trainerId}
            options={trainerOptions}
            onChange={trainerId => setFilters(current => ({ ...current, trainerId }))}
          />
          <FilterSelect
            label={CANDIDATES_PAGE.progressPlaceholder}
            placeholder={CANDIDATES_PAGE.progressPlaceholder}
            value={filters.progress}
            options={PROGRESS_OPTIONS}
            onChange={progress => setFilters(current => ({ ...current, progress }))}
          />
        </Flex>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={candidates}
          loading={isLoading}
          pagination={TABLE_PAGINATION}
          scroll={TABLE_SCROLL}
          locale={{ emptyText: CANDIDATES_PAGE.empty }}
        />
      </Card>
    </>
  );
};
