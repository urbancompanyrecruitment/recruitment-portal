import { NavItem } from '@/shared/components/interface';

export const TRAINER_BASE_PATH = '/trainer';

export const TRAINER_ROUTE = {
  login: 'login',
  forgotPassword: 'forgot-password',
  resetPassword: 'reset-password',
  schedule: 'schedule',
  candidates: 'candidates',
  candidate: 'candidates/:candidateId',
};

export const TRAINER_HOME_PATH = `${TRAINER_BASE_PATH}/${TRAINER_ROUTE.schedule}`;

export const trainerCandidatePath = (candidateId: string): string => `${TRAINER_BASE_PATH}/${TRAINER_ROUTE.candidates}/${candidateId}`;

export const TRAINER_WORKSPACE = 'Trainer workspace';

export const TRAINER_NAV_ITEMS: NavItem[] = [
  { path: TRAINER_HOME_PATH, label: 'Schedule' },
  { path: `${TRAINER_BASE_PATH}/${TRAINER_ROUTE.candidates}`, label: 'Candidates' },
];

export const TRAINER_LOGIN = {
  title: 'Trainer sign in',
  subtitle: 'Sign in with the trainer account the business team created for you to see your interviews and record L1–L3 results.',
  note: 'Trainer accounts are created by the business team. Ask them for access or a password reset.',
  emailError: 'Enter your email',
  passwordError: 'Enter your password',
  submit: 'Sign in →',
};

export const SCHEDULE_PAGE = {
  title: 'Interview schedule',
  subtitle: 'Candidates booked at each centre on the chosen day, with their time, stage and assigned trainer.',
  dateLabel: 'Interview date',
  mineOnly: 'Only my candidates',
  empty: 'No candidates are booked at this centre on this day.',
  noCentre: 'Overseas candidates do not book an interview slot. Find them on the Candidates page.',
};

export const CANDIDATES_PAGE = {
  title: 'Candidates',
  subtitle: 'Every candidate in your area, with the slot, assigned trainer and L1–L3 results.',
  listTitle: 'Candidate tracker',
  searchLabel: 'Search candidates',
  searchPlaceholder: 'Search by name',
  dateRangeLabel: 'Interview dates',
  centrePlaceholder: 'All centres',
  trainerPlaceholder: 'All trainers',
  progressPlaceholder: 'All stages',
  download: 'Download tracker (CSV)',
  empty: 'No candidates match these filters.',
};

export const TRACKER_FILE_NAME = 'candidate-tracker.csv';

export const UNASSIGNED = 'Unassigned';

export const NO_SLOT = 'No slot (overseas)';

export const PROFILE = {
  back: 'Back to candidates',
  detailsTitle: 'Candidate details',
  assessmentsTitle: 'Assessments',
  notesTitle: 'Notes',
  notAssignedNote: 'Only the assigned trainer can record results. Ask the business team to assign this candidate to you.',
  resultLabel: 'Result',
  commentsLabel: 'Comments',
  commentsPlaceholder: 'What you observed (optional)',
  save: 'Save result',
  failConfirmTitle: 'Mark this stage as failed?',
  failConfirmNote: 'A failed stage ends the application. It cannot be undone.',
  failConfirmOk: 'Mark as failed',
  notTaken: 'Not taken yet',
  verifyTitle: 'All three stages passed',
  verifyNote: 'Confirm the candidate as verified to move them to the recruiters’ pool.',
  verify: 'Confirm verified',
  verifiedBy: (name: string, date: string) => `Verified by ${name} on ${date}`,
  verifiedByUpload: (date: string) => `Verified by admin upload on ${date}`,
  notePlaceholder: 'Add a note for other trainers and the business team',
  addNote: 'Add note',
  noNotes: 'No notes yet.',
};

export const TRAINER_MESSAGE = {
  resultSaved: 'Result saved.',
  verified: 'Candidate confirmed as verified.',
  noteAdded: 'Note added.',
};
