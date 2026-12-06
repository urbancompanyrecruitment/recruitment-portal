import { HUB_NOTICE_DAYS, LOCK_DAYS } from '@/domain/constant';
import { CandidateUpdateOutcome, RecruiterStatus, ReservationStatus } from '@/domain/interface';
import { CsvFileGuide, NavItem, PortalOption } from '@/shared/components/interface';
import {
  AccountStatusCopy,
  CandidateTab,
  CandidateTabConfig,
  DashboardMetric,
  DashboardStat,
  ProfileComparator,
  ProfileFilters,
  ProfileSort,
  WorkflowStep,
} from './interface';

export const RECRUITER_WORKSPACE = 'Recruiter workspace';

export const RECRUITER_PATH = {
  home: '/recruiter',
  login: '/recruiter/login',
  signUp: '/recruiter/signup',
  dashboard: '/recruiter/dashboard',
  profiles: '/recruiter/profiles',
  myCandidates: '/recruiter/my-candidates',
  registerPartner: '/recruiter/register-candidate',
  candidateUpdates: '/recruiter/candidate-updates',
  candidate: (candidateId: string) => `/recruiter/candidates/${candidateId}`,
};

export const RESERVATION_REFETCH_MS = 30_000;

export const RECRUITER_NAV_ITEMS: NavItem[] = [
  { path: RECRUITER_PATH.dashboard, label: 'Dashboard' },
  { path: RECRUITER_PATH.profiles, label: 'Available profiles' },
  { path: RECRUITER_PATH.myCandidates, label: 'My candidates' },
  { path: RECRUITER_PATH.registerPartner, label: 'Register a candidate' },
  { path: RECRUITER_PATH.candidateUpdates, label: 'Update dates & hubs' },
];

export const RECRUITER_HOME = {
  title: 'Recruiter portal',
  subtitle: 'Find successful candidates, contact them and record placements.',
};

export const RECRUITER_HOME_OPTIONS: PortalOption[] = [
  {
    title: 'New here?',
    description: 'Request an account with your email and organisation. You can use it once our team approves it.',
    action: 'Request an account →',
    to: RECRUITER_PATH.signUp,
    primary: true,
  },
  {
    title: 'Already have an account?',
    description: 'Sign in with your email and password.',
    action: 'Sign in',
    to: RECRUITER_PATH.login,
  },
];

export const RECRUITER_LOGIN = {
  title: 'Welcome back',
  subtitle: 'Sign in to your recruiter account.',
  signUpPrompt: 'No account yet?',
  signUpLink: 'Request an account',
  accountNote: 'If our team created your account for you, sign in with the temporary password they sent you, then change it.',
};

export const RECRUITER_SIGN_UP = {
  title: 'Request a recruiter account',
  submit: 'Request account →',
  mismatch: 'Passwords do not match',
  approvalNote: 'You can sign in once our team approves your request.',
  termsNote: 'By requesting an account you accept the recruiter',
  loginPrompt: 'Already have an account?',
  loginLink: 'Sign in',
};

export const ACCOUNT_STATUS_COPY: Partial<Record<RecruiterStatus, AccountStatusCopy>> = {
  [RecruiterStatus.Pending]: {
    status: 'info',
    title: 'Your account is waiting for approval',
    message: 'You can use the recruiter dashboard once the team approves your account.',
  },
  [RecruiterStatus.Suspended]: {
    status: 'warning',
    title: 'Your account is suspended',
    message: 'You cannot use the recruiter dashboard while your account is suspended. Contact the team that manages this portal to restore access.',
  },
};

export const ACCOUNT_STATUS_SIGN_OUT = 'Sign out';

export const HERO_SKILL_TAGS = ['English', 'Practical skills', 'Customer understanding'];

export const DASHBOARD_STATS: DashboardStat[] = [
  {
    metric: DashboardMetric.Available,
    label: 'Available profiles',
    hint: 'Verified and ready to contact',
    to: RECRUITER_PATH.profiles,
  },
  {
    metric: DashboardMetric.Awaiting,
    label: 'Awaiting placement',
    hint: 'Locked for you, placement not saved yet',
    to: RECRUITER_PATH.myCandidates,
  },
  {
    metric: DashboardMetric.Placed,
    label: 'Placed',
    hint: 'Your confirmed placements',
    to: RECRUITER_PATH.myCandidates,
  },
];

export const DASHBOARD_PREVIEW_COUNT = 3;

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { title: 'Open a verified profile', description: 'The phone numbers appear immediately and the profile is locked for you.' },
  { title: 'Contact and confirm', description: 'Agree the orientation date and the aggregator with the candidate.' },
  { title: 'Save the placement', description: 'Choose the aggregator and the orientation date before the lock expires.' },
];

export const PROFILE_SORT_OPTIONS = [
  { value: ProfileSort.Verified, label: 'Recently verified' },
  { value: ProfileSort.Name, label: 'Name A–Z' },
];

export const PROFILE_SORTERS: Record<ProfileSort, ProfileComparator> = {
  [ProfileSort.Verified]: (a, b) => (b.verifiedAt ?? '').localeCompare(a.verifiedAt ?? '') || a.name.localeCompare(b.name),
  [ProfileSort.Name]: (a, b) => a.name.localeCompare(b.name),
};

export const DEFAULT_PROFILE_FILTERS: ProfileFilters = { search: '', sort: ProfileSort.Verified };

export const CANDIDATE_TABS: CandidateTabConfig[] = [
  { key: CandidateTab.All, label: 'All candidates' },
  { key: CandidateTab.Awaiting, label: 'Awaiting placement', status: ReservationStatus.AwaitingPlacement },
  { key: CandidateTab.Placed, label: 'Placed', status: ReservationStatus.Placed },
  { key: CandidateTab.JoiningSoon, label: `Joining within ${HUB_NOTICE_DAYS / 7} weeks`, joiningSoon: true },
];

export const RECRUITER_MESSAGE = {
  reserved: 'Profile locked. Contact details are now available.',
  placementSaved: 'Placement saved successfully.',
  released: 'Lock released. The profile is available to all recruiters again.',
  phoneCopied: 'Phone number copied.',
  phoneCopyFailed: 'Could not copy. Select the number manually.',
};

export const ORIENTATION = {
  dateLabel: 'Orientation / joining date',
  dateRequired: 'Select the orientation date',
  dateExtra: 'Confirm this date with the candidate before saving.',
  hubLabel: 'Hub',
  noHub: 'Allocation pending',
  hubPlaceholder: 'Hub name',
  hubRequired: 'Enter the hub name',
  change: 'Change',
  changeDateLabel: 'Change orientation date',
  changeHubLabel: 'Change hub',
  setHub: 'Set hub',
  save: 'Save',
  cancel: 'Cancel',
  dateSaved: 'Orientation date saved. The candidate has been notified.',
  hubSaved: 'Hub saved.',
  editNote: 'You can change the orientation date and the hub until the candidate joins. The aggregator can only be changed by the business team. The candidate is notified of every new date.',
  joinedNote: 'The candidate has joined. Contact the business team to change their details.',
  requestTitle: (date: string) => `The candidate asked to move the orientation date to ${date}.`,
  requestNote: 'Accepting changes the date. Keeping the current date rejects the request. The candidate is told either way.',
  accept: 'Accept new date',
  reject: 'Keep current date',
  rejectConfirm: 'Keep the current date and tell the candidate their request was not accepted?',
  accepted: 'New date accepted. The candidate has been notified.',
  rejected: 'Request declined. The candidate has been notified.',
  changeRequested: 'Change requested',
};

export const CANDIDATE_UPDATE_CSV_HEADERS: ['candidate_id', 'name', 'orientation_date', 'hub_name'] = ['candidate_id', 'name', 'orientation_date', 'hub_name'];

export const CANDIDATE_UPDATES_GUIDE: CsvFileGuide = {
  title: 'Update dates & hubs',
  purpose: 'Change the orientation date and the hub of many of your candidates at once.',
  action: 'Upload updated file',
  columns: CANDIDATE_UPDATE_CSV_HEADERS,
  conditions: [
    'Download your candidates, change orientation_date or hub_name, save as CSV and upload the file. candidate_id and name identify the row; do not change them.',
    'orientation_date is YYYY-MM-DD (2030-01-10) or day first, DD/MM/YYYY (10/01/2030), today or later.',
    'The orientation date can be changed for placed candidates. The hub can be set for placed candidates and for candidates locked for you.',
    'A blank cell keeps the current value. Rows you did not change are skipped.',
    'Candidates who have joined are not in the file and cannot be changed here.',
    'The candidate is notified of every new orientation date.',
    'A value with a comma must be in double quotes; spreadsheet apps do this when they save as CSV.',
    'At most 5,000 rows. Rows that could not be applied are listed after the upload and can be downloaded.',
  ],
};

export const CANDIDATE_UPDATES = {
  downloadAction: 'Download my candidates',
  downloadFileName: 'my-candidates.csv',
  downloadSummary: (count: number) => `${count} candidate${count === 1 ? '' : 's'} in the file: placed or locked for you, not joined yet.`,
  resultTitle: (fileName: string) => `Result: ${fileName}`,
  summary: (counts: { updated: number; unchanged: number; errors: number }) =>
    `${counts.updated} updated · ${counts.unchanged} unchanged · ${counts.errors} not applied`,
  dateChange: (from: string, to: string) => `${from} → ${to}`,
  failCsvAction: 'Download rows not applied',
  failCsvFileName: 'candidate-updates-not-applied.csv',
  failCsvHeaders: ['row', 'candidate_id', 'orientation_date', 'hub_name', 'reason'],
  completed: 'File processed.',
  unknownCandidate: 'Unknown candidate',
};

export const CANDIDATE_UPDATE_OUTCOME_LABEL: Record<CandidateUpdateOutcome, string> = {
  [CandidateUpdateOutcome.Updated]: 'Updated',
  [CandidateUpdateOutcome.Unchanged]: 'No change',
  [CandidateUpdateOutcome.InvalidCandidateId]: 'candidate_id is not a valid candidate ID',
  [CandidateUpdateOutcome.DuplicateInFile]: 'Candidate appears more than once in the file',
  [CandidateUpdateOutcome.NotYourCandidate]: 'Not one of your candidates',
  [CandidateUpdateOutcome.LockEnded]: 'Your lock on this candidate has ended',
  [CandidateUpdateOutcome.InvalidDate]: 'orientation_date is not a valid date',
  [CandidateUpdateOutcome.DateInPast]: 'orientation_date is in the past',
  [CandidateUpdateOutcome.NotPlaced]: 'The placement is not saved yet, so the date cannot be set here',
  [CandidateUpdateOutcome.AlreadyJoined]: 'The candidate has already joined',
  [CandidateUpdateOutcome.HubTooLong]: 'hub_name is longer than 120 characters',
};

export const LOCK_NOTE = `The lock lasts ${LOCK_DAYS} days. Contacting the candidate does not extend it; only a saved placement ends it early.`;

export const NO_EXPIRY_LOCK = {
  title: 'Locked for your account with no expiry',
  note: 'You registered this candidate, so the lock stays with you until you save the placement or release it.',
};

export const PLACEMENT_FORM = {
  aggregatorLabel: 'Aggregator',
  aggregatorHint: 'The aggregator under which the work permit will be processed.',
  aggregatorError: 'Choose the aggregator',
  aggregatorPlaceholder: 'Select an aggregator',
  noAggregators:
    'No aggregators have been added to your account yet. Ask the team to add one; you can save the placement after that.',
};

export const REGISTER_PARTNER = {
  title: 'Register a candidate',
  subtitle: 'Register a candidate on their behalf and book their interview slot.',
  note: 'A candidate you register is held for you: once they are verified, they are locked to your account with no expiry.',
  successMessage: 'Candidate registered.',
  successTitle: (name: string) => `${name} is registered`,
  successSubtitle:
    'The business team will contact them before the interview. They can sign in with their mobile number and full name. Once they are verified they appear in your candidates, locked to you with no expiry.',
  registerAnother: 'Register another candidate',
  viewCandidates: 'View my candidates',
};

export const MY_CANDIDATES = {
  joiningSoonNote: `Placed candidates starting in the next ${HUB_NOTICE_DAYS} days. Share the hub with them before they join.`,
  searchPlaceholder: 'Search by name, nationality, location, aggregator or hub',
  updatesLink: 'Update dates & hubs by CSV',
  searchLabel: 'Search my candidates',
};

export const REGISTERED_PARTNERS = {
  title: 'Candidates you registered',
  note: 'They are held for you: once verified, each one is locked to your account with no expiry and appears in the table above.',
  empty: 'You have not registered any candidates yet.',
  register: 'Register a candidate',
  searchPlaceholder: 'Search by name or mobile',
  searchLabel: 'Search candidates you registered',
  searchEmpty: 'No registered candidates match this search or filter.',
};

export const WHITESPACE = /\s+/g;

export const PROFILE_FILTER = {
  nationalityLabel: 'Filter by nationality',
  nationalityPlaceholder: 'All nationalities',
  deepCleaningLabel: 'Filter by deep-cleaning experience',
  deepCleaningPlaceholder: 'Deep cleaning: any',
  dogsLabel: 'Filter by comfort with dogs',
  dogsPlaceholder: 'Comfortable with dogs: any',
  singaporePhoneLabel: 'Filter by Singapore number',
  singaporePhonePlaceholder: 'Singapore number: any',
};

export const REGISTERED_STATUS_FILTER = {
  label: 'Filter registered candidates by status',
  placeholder: 'All statuses',
};
