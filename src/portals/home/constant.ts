import { APP_NAME } from '@/domain/constant';
import { UserRole } from '@/domain/interface';
import { PORTAL_PATH } from '@/shared/auth/constant';
import { PortalOption } from '@/shared/components/interface';

export const HOME = {
  title: `Welcome to ${APP_NAME}`,
  subtitle: 'The job portal for cleaning professionals in Singapore.',
};

export const HOME_OPTIONS: PortalOption[] = [
  {
    title: 'I am looking for a job',
    description: 'Apply for a job or check your application.',
    action: 'Go to job applicant page →',
    to: PORTAL_PATH[UserRole.Partner],
    primary: true,
  },
  {
    title: 'I am a recruiter',
    description: 'For recruiters only. Request an account, or sign in to track candidates.',
    action: 'Go to recruiter page →',
    to: PORTAL_PATH[UserRole.Recruiter],
  },
];
