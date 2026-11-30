import { Button, Flex, Form, Input, Typography } from 'antd';
import { useState } from 'react';
import { changeHub } from '@/api/reservations';
import { HUB_NAME_MAX_LENGTH } from '@/domain/constant';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { ORIENTATION } from '../constant';
import { HubEditorProps, HubFormValues } from '../interface';

export const HubEditor = ({ candidateId, hubName, editable }: HubEditorProps) => {
  const [editing, setEditing] = useState(false);
  const save = useAppMutation((value: string) => changeHub(candidateId, value), ORIENTATION.hubSaved);

  if (!editing) {
    return (
      <Flex gap={8} align="center" wrap>
        {hubName ? <span>{hubName}</span> : <Typography.Text type="secondary">{ORIENTATION.noHub}</Typography.Text>}
        {editable && (
          <Button size="small" type="link" aria-label={hubName ? ORIENTATION.changeHubLabel : undefined} onClick={() => setEditing(true)}>
            {hubName ? ORIENTATION.change : ORIENTATION.setHub}
          </Button>
        )}
      </Flex>
    );
  }

  return (
    <Form<HubFormValues>
      layout="inline"
      initialValues={{ hubName }}
      onFinish={values => save.mutate(values.hubName.trim(), { onSuccess: () => setEditing(false) })}
    >
      <Form.Item name="hubName" rules={[{ required: true, whitespace: true, message: ORIENTATION.hubRequired }]}>
        <Input aria-label={ORIENTATION.hubLabel} placeholder={ORIENTATION.hubPlaceholder} maxLength={HUB_NAME_MAX_LENGTH} />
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
