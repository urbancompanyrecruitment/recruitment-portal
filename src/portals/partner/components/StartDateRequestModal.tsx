import { DatePicker, Form, Modal, Typography } from 'antd';
import dayjs from 'dayjs';
import { requestStartDateChange } from '@/api/candidates';
import { DATE_FORMAT } from '@/domain/constant';
import { toIsoDate } from '@/domain/format';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { PARTNER_PLACEMENT } from '../constant';
import { StartDateRequestFormValues, StartDateRequestModalProps } from '../interface';

export const StartDateRequestModal = ({ open, placement, onClose }: StartDateRequestModalProps) => {
  const [form] = Form.useForm<StartDateRequestFormValues>();
  const sendRequest = useAppMutation(requestStartDateChange, PARTNER_PLACEMENT.success);

  return (
    <Modal
      open={open}
      title={PARTNER_PLACEMENT.requestTitle}
      okText={PARTNER_PLACEMENT.submit}
      confirmLoading={sendRequest.isPending}
      destroyOnHidden
      onOk={() => form.submit()}
      onCancel={onClose}
    >
      <Typography.Paragraph type="secondary">{PARTNER_PLACEMENT.requestNote}</Typography.Paragraph>
      {placement.requestedStartDate && <Typography.Paragraph type="secondary">{PARTNER_PLACEMENT.requestReplaceNote}</Typography.Paragraph>}
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        clearOnDestroy
        onFinish={values => sendRequest.mutate(toIsoDate(values.startDate), { onSuccess: onClose })}
      >
        <Form.Item name="startDate" label={PARTNER_PLACEMENT.dateLabel} rules={[{ required: true, message: PARTNER_PLACEMENT.dateRequired }]}>
          <DatePicker
            style={{ width: '100%' }}
            format={DATE_FORMAT}
            disabledDate={date => date.isBefore(dayjs(), 'day') || date.isSame(dayjs(placement.startDate), 'day')}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
