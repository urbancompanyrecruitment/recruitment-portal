import { Alert, Button, Flex, Popconfirm } from 'antd';
import { decideStartDateRequest } from '@/api/reservations';
import { formatDate } from '@/domain/format';
import { StartDateDecision } from '@/domain/interface';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { ORIENTATION } from '../constant';
import { StartDateRequestAlertProps } from '../interface';

export const StartDateRequestAlert = ({ candidateId, requestedStartDate }: StartDateRequestAlertProps) => {
  const accept = useAppMutation(() => decideStartDateRequest(candidateId, StartDateDecision.Accept, requestedStartDate), ORIENTATION.accepted);
  const reject = useAppMutation(() => decideStartDateRequest(candidateId, StartDateDecision.Reject, requestedStartDate), ORIENTATION.rejected);

  return (
    <Alert
      type="info"
      showIcon
      style={{ marginBottom: 16 }}
      title={ORIENTATION.requestTitle(formatDate(requestedStartDate))}
      description={
        <Flex vertical gap={10}>
          <span className="small">{ORIENTATION.requestNote}</span>
          <Flex gap={8} wrap>
            <Button type="primary" loading={accept.isPending} disabled={reject.isPending} onClick={() => accept.mutate(undefined)}>
              {ORIENTATION.accept}
            </Button>
            <Popconfirm title={ORIENTATION.rejectConfirm} onConfirm={() => reject.mutate(undefined)}>
              <Button loading={reject.isPending} disabled={accept.isPending}>
                {ORIENTATION.reject}
              </Button>
            </Popconfirm>
          </Flex>
        </Flex>
      }
    />
  );
};
