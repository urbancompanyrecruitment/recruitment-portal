import { Button, Card, Col, Form, Input, Row, Select } from 'antd';
import { useState } from 'react';
import { TrainerInput } from '@/api/interface';
import { createTrainer } from '@/api/people';
import { AREA_OPTIONS } from '@/domain/constant';
import { Notice } from '@/shared/components/ui';
import { useAppMutation } from '@/shared/hooks/useAppMutation';
import { ADMIN_MESSAGE, TRAINERS_PAGE } from '../constant';
import { TemporaryPasswordNotice } from '../interface';
import { TemporaryPasswordModal } from './TemporaryPasswordModal';

export const CreateTrainerForm = () => {
  const [form] = Form.useForm<TrainerInput>();
  const [notice, setNotice] = useState<TemporaryPasswordNotice>();
  const addTrainer = useAppMutation(createTrainer, ADMIN_MESSAGE.trainerCreated);

  return (
    <Card title={TRAINERS_PAGE.createTitle}>
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={({ name, email, country }) =>
          addTrainer.mutate(
            { name: name.trim(), email: email.trim().toLowerCase(), country },
            {
              onSuccess: created => {
                form.resetFields();
                setNotice({ name: created.trainer.name, account: created.trainer.email, password: created.temporaryPassword });
              },
            },
          )
        }
      >
        <Row gutter={18}>
          <Col xs={24} md={8}>
            <Form.Item name="name" label="Name" rules={[{ required: true, whitespace: true }]}>
              <Input placeholder="Trainer full name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}>
              <Input inputMode="email" placeholder="trainer@urbancompany.com" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item name="country" label={TRAINERS_PAGE.areaLabel} rules={[{ required: true, message: TRAINERS_PAGE.areaError }]}>
              <Select options={AREA_OPTIONS} placeholder={TRAINERS_PAGE.areaLabel} aria-label={TRAINERS_PAGE.areaLabel} />
            </Form.Item>
          </Col>
        </Row>
        <Notice>{TRAINERS_PAGE.createNote}</Notice>
        <Button type="primary" htmlType="submit" loading={addTrainer.isPending}>
          {TRAINERS_PAGE.createSubmit}
        </Button>
      </Form>
      <TemporaryPasswordModal notice={notice} onClose={() => setNotice(undefined)} />
    </Card>
  );
};
