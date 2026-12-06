import { useMutation } from '@tanstack/react-query';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { Link } from 'react-router-dom';
import { signInTrainer } from '@/api/auth';
import { UserRole } from '@/domain/interface';
import { FORGOT_PASSWORD_PATH } from '@/shared/auth/constant';
import { useAuth } from '@/shared/auth/session';
import { LoginShell } from '@/shared/components/LoginShell';
import { FORGOT_PASSWORD } from '@/shared/passwordReset/constant';
import { TRAINER_LOGIN } from '../constant';
import { TrainerLoginFormValues } from '../interface';

export const LoginPage = () => {
  const { signInAs } = useAuth();
  const login = useMutation({
    mutationFn: ({ email, password }: TrainerLoginFormValues) => signInTrainer(email.trim().toLowerCase(), password),
    onSuccess: signInAs,
  });

  return (
    <LoginShell title={TRAINER_LOGIN.title} subtitle={TRAINER_LOGIN.subtitle}>
      <Card style={{ marginTop: 20 }}>
        <Form layout="vertical" requiredMark={false} onFinish={(values: TrainerLoginFormValues) => login.mutate(values)}>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: TRAINER_LOGIN.emailError }]}>
            <Input inputMode="email" autoComplete="email" placeholder="you@company.com" />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true, message: TRAINER_LOGIN.passwordError }]}>
            <Input.Password autoComplete="current-password" />
          </Form.Item>
          <Typography.Paragraph className="small" style={{ margin: '-8px 0 16px', textAlign: 'right' }}>
            <Link to={FORGOT_PASSWORD_PATH[UserRole.Trainer] ?? ''}>{FORGOT_PASSWORD.link}</Link>
          </Typography.Paragraph>
          {login.error && <Alert type="error" showIcon title={login.error.message} style={{ marginBottom: 16 }} />}
          <Button type="primary" htmlType="submit" block loading={login.isPending}>
            {TRAINER_LOGIN.submit}
          </Button>
        </Form>
      </Card>
      <Typography.Paragraph type="secondary" className="small" style={{ margin: '16px 0 0' }}>
        {TRAINER_LOGIN.note}
      </Typography.Paragraph>
    </LoginShell>
  );
};
