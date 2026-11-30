import { DownloadOutlined, UploadOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Flex, Table, TableColumnsType, Upload } from 'antd';
import { useState } from 'react';
import { CandidateUpdateImportResult, CandidateUpdateImportRow, CandidateUpdateRow } from '@/api/interface';
import { importCandidateUpdates } from '@/api/reservations';
import { formatDate } from '@/domain/format';
import { CandidateUpdateOutcome, PartnerState, UserRole } from '@/domain/interface';
import { isLockActive, isPlaced } from '@/domain/reservation';
import { useSessionUser } from '@/shared/auth/session';
import { CsvFileCard } from '@/shared/components/CsvFileCard';
import { PageHeader } from '@/shared/components/ui';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { downloadCsv, parseCsvRecords } from '@/shared/utils/csv';
import { CANDIDATE_UPDATE_CSV_HEADERS, CANDIDATE_UPDATE_OUTCOME_LABEL, CANDIDATE_UPDATES, CANDIDATE_UPDATES_GUIDE } from '../constant';
import { useMyReservations } from '../hooks';

const toResultColumns = (nameById: Map<string, string>): TableColumnsType<CandidateUpdateImportRow> => [
  { title: 'Row', dataIndex: 'rowNumber', key: 'rowNumber', width: 70 },
  {
    title: 'Candidate',
    key: 'candidate',
    render: (_, row) => (
      <>
        <div>{nameById.get(row.candidateId.toLowerCase()) ?? CANDIDATE_UPDATES.unknownCandidate}</div>
        <div className="muted small">{row.candidateId}</div>
      </>
    ),
  },
  {
    title: 'Orientation date',
    key: 'orientationDate',
    render: (_, row) =>
      row.newOrientationDate
        ? CANDIDATE_UPDATES.dateChange(formatDate(row.previousOrientationDate), formatDate(row.newOrientationDate))
        : row.orientationDate,
  },
  { title: 'Hub', dataIndex: 'hubName', key: 'hubName' },
  { title: 'Result', key: 'outcome', render: (_, row) => CANDIDATE_UPDATE_OUTCOME_LABEL[row.outcome] },
];

const isApplied = (row: CandidateUpdateImportRow): boolean =>
  row.outcome === CandidateUpdateOutcome.Updated || row.outcome === CandidateUpdateOutcome.Unchanged;

export const CandidateUpdatesPage = () => {
  const user = useSessionUser(UserRole.Recruiter);
  const { data = [], dataUpdatedAt } = useMyReservations(user.id);
  const [result, setResult] = useState<CandidateUpdateImportResult>();
  const upload = useAppMutation(
    ({ rows, fileName }: { rows: CandidateUpdateRow[]; fileName: string }) => importCandidateUpdates(rows, fileName),
    CANDIDATE_UPDATES.completed,
  );
  const editable = data.filter(
    ({ candidate, reservation }) =>
      candidate.state !== PartnerState.Joined && (isPlaced(reservation) || isLockActive(reservation, dataUpdatedAt)),
  );
  const nameById = new Map(data.map(({ candidate }) => [candidate.id, candidate.name]));
  const reportedRows = result?.rows.filter(row => row.outcome !== CandidateUpdateOutcome.Unchanged) ?? [];
  const failedRows = result?.rows.filter(row => !isApplied(row)) ?? [];

  return (
    <>
      <PageHeader title={CANDIDATE_UPDATES_GUIDE.title} subtitle={CANDIDATE_UPDATES_GUIDE.purpose} />
      <Flex vertical gap={18}>
        <CsvFileCard guide={CANDIDATE_UPDATES_GUIDE} summary={CANDIDATE_UPDATES.downloadSummary(editable.length)}>
          <Button
            icon={<DownloadOutlined />}
            disabled={!editable.length}
            onClick={() =>
              downloadCsv(
                [
                  CANDIDATE_UPDATE_CSV_HEADERS,
                  ...editable.map(({ candidate, reservation }) => [candidate.id, candidate.name, reservation.startDate ?? '', candidate.hubName ?? '']),
                ],
                CANDIDATE_UPDATES.downloadFileName,
              )
            }
          >
            {CANDIDATE_UPDATES.downloadAction}
          </Button>
          <Upload
            accept=".csv,text/csv"
            showUploadList={false}
            beforeUpload={file => {
              file.text().then(text =>
                upload.mutate(
                  {
                    rows: parseCsvRecords(text, CANDIDATE_UPDATE_CSV_HEADERS).map(row => ({
                      candidateId: row.candidate_id,
                      orientationDate: row.orientation_date,
                      hubName: row.hub_name,
                    })),
                    fileName: file.name,
                  },
                  { onSuccess: setResult },
                ),
              );

              return false;
            }}
          >
            <Button type="primary" icon={<UploadOutlined />} loading={upload.isPending}>
              {CANDIDATE_UPDATES_GUIDE.action}
            </Button>
          </Upload>
        </CsvFileCard>

        {result && (
          <Card
            title={CANDIDATE_UPDATES.resultTitle(result.fileName)}
            extra={
              failedRows.length ? (
                <Button
                  icon={<DownloadOutlined />}
                  onClick={() =>
                    downloadCsv(
                      [
                        CANDIDATE_UPDATES.failCsvHeaders,
                        ...failedRows.map(row => [row.rowNumber, row.candidateId, row.orientationDate, row.hubName, CANDIDATE_UPDATE_OUTCOME_LABEL[row.outcome]]),
                      ],
                      CANDIDATE_UPDATES.failCsvFileName,
                    )
                  }
                >
                  {CANDIDATE_UPDATES.failCsvAction}
                </Button>
              ) : null
            }
          >
            <Alert
              type={failedRows.length ? 'warning' : 'success'}
              showIcon
              title={CANDIDATE_UPDATES.summary(result.counts)}
              style={{ marginBottom: reportedRows.length ? 16 : 0 }}
            />
            {reportedRows.length > 0 && <Table rowKey="rowNumber" columns={toResultColumns(nameById)} dataSource={reportedRows} pagination={false} size="small" />}
          </Card>
        )}
      </Flex>
    </>
  );
};
