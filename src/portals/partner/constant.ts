import { formatDate } from '@/domain/format';
import { PartnerNotificationType, PartnerStage, StartDateNoticeOutcome } from '@/domain/interface';
import { PortalOption } from '@/shared/components/interface';
import { NotificationCopy } from './interface';

export const PARTNER_ROUTE = {
  home: '/candidate',
  registration: '/candidate/register',
  login: '/candidate/login',
  status: '/candidate/status',
};

export const PARTNER_HEADER = {
  tagline: 'Job application',
  checkStatus: 'Check my application',
  myStatus: 'My application',
  signOut: 'Sign out',
};

export const PARTNER_HOME = {
  title: 'Find a cleaning job in Singapore',
  subtitle: 'Apply once and choose your assessment time. Check your application at any time.',
  register: {
    title: 'New application?',
    description: 'Fill in your details and choose your assessment time.',
    action: 'Apply now →',
  },
  login: {
    title: 'Already applied?',
    description: 'Sign in with your mobile number and full name to check your application.',
    action: 'Sign in',
  },
};

export const PARTNER_HOME_OPTIONS: PortalOption[] = [
  { ...PARTNER_HOME.register, to: PARTNER_ROUTE.registration, primary: true },
  { ...PARTNER_HOME.login, to: PARTNER_ROUTE.login },
];

export const REGISTRATION = {
  title: 'Apply for a job',
  subtitle: 'Fill in your details and choose your assessment time.',
  successMessage: 'Registration saved.',
};

export const INVALID_CREDENTIALS_CODE = 'INVALID_CREDENTIALS';

export const PARTNER_LOGIN = {
  title: 'Check your application',
  subtitle: 'Sign in with your mobile number and the full name you used when you applied.',
  phoneLabel: 'Mobile number',
  phoneError: 'Start with + and your country code, e.g. +65 9123 4567',
  fullNameLabel: 'Full name',
  fullNameError: 'Enter your full name',
  wrongDetails: 'Wrong mobile number or full name. Please try again.',
  submit: 'Sign in →',
  registerPrompt: 'Not applied yet?',
  registerLink: 'Apply for a job',
};

export const PARTNER_STATUS = {
  title: 'Your application',
  subtitle: 'We will contact you on your mobile number at each step.',
  stages: [
    { title: 'Applied', content: 'We have your details and assessment time.' },
    { title: 'Passed', content: 'You passed the assessment.' },
    { title: 'Agent found', content: 'An agent will contact you' },
    { title: 'Joined', content: 'You have started with your employer.' },
  ],
  failedStage: { title: 'Not verified', content: 'You did not pass the assessment.' },
  failedNotice: 'You did not pass the verification, so this application is closed. There are no further steps.',
  hubLabel: 'Hub',
  phoneLabel: 'Mobile number',
  noSlotLabel: 'Assessment',
  noSlot: 'We will contact you about the next steps.',
};

export const PARTNER_RESCHEDULE = {
  action: 'Change assessment time',
  note: 'Cannot make it or missed your assessment? You can choose a new date and time.',
  title: 'Choose a new assessment time',
  submit: 'Confirm new time',
  success: 'Your assessment time has been changed.',
};

export const PARTNER_NOTIFICATIONS = {
  label: 'Notifications',
  title: 'Notifications',
  empty: 'No notifications yet.',
};

export const NOTIFICATION_REFETCH_MS = 60_000;

export const NOTIFICATION_COPY: Record<PartnerNotificationType, NotificationCopy> = {
  [PartnerNotificationType.Verified]: {
    title: 'You are verified',
    body: () => 'You passed the assessment. A recruiter will contact you about your placement.',
  },
  [PartnerNotificationType.Placement]: {
    title: 'Your placement is confirmed',
    body: data => `Aggregator: ${data?.aggregatorName ?? 'to be confirmed'}. Orientation date: ${formatDate(data?.startDate)}.`,
  },
  [PartnerNotificationType.StartDate]: {
    title: 'Orientation date update',
    body: data => {
      if (data?.outcome === StartDateNoticeOutcome.RequestRejected) {
        return `Your request to move it to ${formatDate(data.requestedStartDate)} was not accepted. Your orientation date stays ${formatDate(data.startDate)}.`;
      }

      const prefix = data?.outcome === StartDateNoticeOutcome.RequestAccepted ? 'Your request was accepted. ' : '';

      return `${prefix}Your orientation date is now ${formatDate(data?.startDate)}.`;
    },
  },
};

export const PARTNER_PLACEMENT = {
  dateLabel: 'Orientation / joining date',
  aggregatorLabel: 'Aggregator',
  requested: (date: string) => `You asked to move it to ${date}. Waiting for your recruiter.`,
  requestAction: 'Request a different date',
  requestTitle: 'Request a different orientation date',
  requestNote: 'Your recruiter will accept or decline the new date. Until then your current date stays. You will get a notification either way.',
  requestReplaceNote: 'You already asked for a new date. Sending another request replaces it.',
  dateRequired: 'Choose the date you can start',
  submit: 'Send request',
  success: 'Request sent to your recruiter.',
};

export const THANK_YOU = {
  title: 'Thank you – your application is complete',
  subtitle: 'We will contact you on your mobile number.',
  checkStatus: 'Check my application',
  phoneLabel: 'Mobile number',
  noSlotLabel: 'Assessment',
  noSlot: 'We will contact you about the next steps.',
  registerAnother: 'Apply for another person',
};

export const STAGE_ORDER: PartnerStage[] = [PartnerStage.Registered, PartnerStage.Verified, PartnerStage.Placed, PartnerStage.Joined];

export const FAILED_STAGE_INDEX = 1;
