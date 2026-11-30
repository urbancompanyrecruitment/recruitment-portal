import { Button, DatePicker, Flex, Form } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { changeStartDate } from '@/api/reservations';
import { DATE_FORMAT } from '@/domain/constant';
import { formatDate, toIsoDate } from '@/domain/format';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { ORIENTATION } from '../constant';
import { StartDateEditorProps, StartDateFormValues } from '../interface';

export const StartDateEditor = ({ candidateId, startDate, editable }: StartDateEditorProps) => {
  const [editing, setEditing] = useState(false);
  const save = useAppMutation((value: string) => changeStartDate(candidateId, value), ORIENTATION.dateSaved);

  if (!editing) {
    return (
      <Flex gap={8} align="center" wrap>
        <span>{formatDate(startDate)}</span>
        {editable && (
          <Button size="small" type="link" aria-label={ORIENTATION.changeDateLabel} onClick={() => setEditing(true)}>
            {ORIENTATION.change}
          </Button>
        )}
      </Flex>
    );
  }

  return (
    <Form<StartDateFormValues>
      layout="inline"
      initialValues={{ startDate: startDate ? dayjs(startDate) : undefined }}
      onFinish={values => save.mutate(toIsoDate(values.startDate), { onSuccess: () => setEditing(false) })}
    >
      <Form.Item name="startDate" rules={[{ required: true, message: ORIENTATION.dateRequired }]}>
        <DatePicker aria-label={ORIENTATION.dateLabel} format={DATE_FORMAT} disabledDate={date => date.isBefore(dayjs(), 'day')} />
      </Form.Item>
      <Flex gap={6}>
        <Button type="primary" htmlType="submit" loading={save.isPending}>
          {ORIENTATION.save}
        </Button>
        <Button onClick={() => setEditing(false)}>{ORIENTATION.cancel}</Button>
      </Flex>
    </Form>
  );
};
