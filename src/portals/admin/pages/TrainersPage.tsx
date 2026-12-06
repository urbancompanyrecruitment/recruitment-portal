import { Button, Card, Flex, Popconfirm, Table, TableColumnsType, Tag, Typography } from 'antd';
import { useState } from 'react';
import { useTrainers } from '@/api/hooks';
import { resetTrainerPassword, setTrainerStatus } from '@/api/people';
import { AREA_LABEL, TRAINER_STATUS_TAG } from '@/domain/constant';
import { formatDateTime } from '@/domain/format';
import { Trainer } from '@/domain/interface';
import { TABLE_PAGINATION, TABLE_SCROLL } from '@/shared/components/constant';
import { PageHeader } from '@/shared/components/ui';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { CreateTrainerForm } from '../components/CreateTrainerForm';
import { TemporaryPasswordModal } from '../components/TemporaryPasswordModal';
import { ADMIN_MESSAGE, LAST_SIGN_IN, RESET_PASSWORD, TRAINER_STATUS_ACTION, TRAINERS_PAGE } from '../constant';
import { TemporaryPasswordNotice, TrainerStatusVariables } from '../interface';

export const TrainersPage = () => {
  const [notice, setNotice] = useState<TemporaryPasswordNotice>();
  const { data: trainers = [], isLoading } = useTrainers();
  const changeStatus = useAppMutation(
    ({ trainer, status }: TrainerStatusVariables) => setTrainerStatus(trainer.id, status),
    ADMIN_MESSAGE.trainerAccessUpdated,
  );
  const resetPassword = useAppMutation((trainer: Trainer) => resetTrainerPassword(trainer.id), ADMIN_MESSAGE.passwordReset);

  const columns: TableColumnsType<Trainer> = [
    {
      title: 'Trainer',
      key: 'trainer',
      render: (_, trainer) => (
        <>
          <Typography.Text strong>{trainer.name}</Typography.Text>
          <div className="muted small">{trainer.email}</div>
        </>
      ),
    },
    { title: TRAINERS_PAGE.areaLabel, key: 'area', render: (_, trainer) => AREA_LABEL[trainer.country] },
    {
      title: 'Status',
      key: 'status',
      render: (_, trainer) => <Tag color={TRAINER_STATUS_TAG[trainer.status].color}>{TRAINER_STATUS_TAG[trainer.status].label}</Tag>,
    },
    {
      title: 'Last sign-in',
      key: 'lastLoginAt',
      render: (_, trainer) => (trainer.lastLoginAt ? formatDateTime(trainer.lastLoginAt) : LAST_SIGN_IN.never),
    },
    {
      title: '',
      key: 'actions',
      align: 'right',
      fixed: 'right',
      render: (_, trainer) => {
        const action = TRAINER_STATUS_ACTION[trainer.status];

        return (
          <Flex gap={8} justify="flex-end">
            <Popconfirm
              title={RESET_PASSWORD.confirmTitle(trainer.name)}
              description={RESET_PASSWORD.confirmNote}
              okText={RESET_PASSWORD.action}
              placement="topRight"
              onConfirm={() =>
                resetPassword.mutate(trainer, {
                  onSuccess: result => setNotice({ name: trainer.name, account: trainer.email, password: result.temporaryPassword }),
                })
              }
            >
              <Button size="small" aria-label={`${RESET_PASSWORD.action} for ${trainer.name}`} loading={resetPassword.isPending && resetPassword.variables?.id === trainer.id}>
                {RESET_PASSWORD.action}
              </Button>
            </Popconfirm>
            <Button
              size="small"
              danger={action.danger}
              aria-label={`${action.label} ${trainer.name}`}
              loading={changeStatus.isPending && changeStatus.variables?.trainer.id === trainer.id}
              onClick={() => changeStatus.mutate({ trainer, status: action.next })}
            >
              {action.label}
            </Button>
          </Flex>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader title={TRAINERS_PAGE.title} subtitle={TRAINERS_PAGE.subtitle} />
      <Flex vertical gap={18}>
        <CreateTrainerForm />
        <Card title={TRAINERS_PAGE.listTitle} styles={{ body: { padding: 0 } }}>
          <Table
            rowKey="id"
            columns={columns}
            dataSource={trainers}
            loading={isLoading}
            pagination={TABLE_PAGINATION}
            scroll={TABLE_SCROLL}
            locale={{ emptyText: TRAINERS_PAGE.none }}
          />
        </Card>
      </Flex>
      <TemporaryPasswordModal notice={notice} onClose={() => setNotice(undefined)} />
    </>
  );
};
