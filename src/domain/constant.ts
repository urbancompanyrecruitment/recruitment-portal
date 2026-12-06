import {
  AdminRole,
  AssessmentResult,
  AssessmentStage,
  CandidateProgress,
  CookingFrequency,
  LabelledOption,
  PartnerCountry,
  PartnerState,
  RecruiterStatus,
  RecruitmentSource,
  SlotRowOutcome,
  TagStyle,
  TrainerStatus,
  YesNoFilter,
} from './interface';

export const APP_NAME = 'TalentLink';

export const TERMS = {
  label: 'Terms and Conditions (PDF)',
  partnerPdf: '/terms/candidate-terms-and-conditions.pdf',
  recruiterPdf: '/terms/recruiter-terms-and-conditions.pdf',
};

export const INTERVIEW_TIME_ZONE = 'Asia/Singapore';

export const SLOT_ID_SEPARATOR = '_';

export const PARTNER_COUNTRY_OPTIONS: LabelledOption<PartnerCountry>[] = Object.values(PartnerCountry).map(value => ({
  value,
  label: value,
}));

export const NATIONALITIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
  'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
  'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
  'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
  'Côte d’Ivoire', 'Croatia', 'Cuba', 'Cyprus', 'Czechia', 'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic',
  'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland',
  'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea',
  'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran',
  'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati',
  'Kosovo', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein',
  'Lithuania', 'Luxembourg', 'Macau', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands',
  'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique',
  'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea',
  'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru',
  'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
  'Samoa', 'San Marino', 'São Tomé and Príncipe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia',
  'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname',
  'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga',
  'Trinidad and Tobago', 'Tunisia', 'Türkiye', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
  'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe',
];

export const NATIONALITY_OPTIONS: LabelledOption<string>[] = NATIONALITIES.map(value => ({ value, label: value }));

export const PARTNER_STATE_TAG: Record<PartnerState, TagStyle> = {
  [PartnerState.SignedUp]: { label: 'Signed up' },
  [PartnerState.Verified]: { label: 'Verified', color: 'success' },
  [PartnerState.VerificationFailed]: { label: 'Verification failed', color: 'error' },
  [PartnerState.Placed]: { label: 'Placed', color: 'purple' },
  [PartnerState.Joined]: { label: 'Joined', color: 'blue' },
};

export const PARTNER_STATE_OPTIONS: LabelledOption<PartnerState>[] = Object.values(PartnerState).map(value => ({
  value,
  label: PARTNER_STATE_TAG[value].label,
}));

export const RECRUITER_STATUS_TAG: Record<RecruiterStatus, TagStyle> = {
  [RecruiterStatus.Pending]: { label: 'Waiting for approval', color: 'warning' },
  [RecruiterStatus.Active]: { label: 'Active', color: 'success' },
  [RecruiterStatus.Suspended]: { label: 'Suspended', color: 'error' },
  [RecruiterStatus.Rejected]: { label: 'Rejected' },
};

export const ADMIN_ROLE_LABEL: Record<AdminRole, string> = {
  [AdminRole.SuperAdmin]: 'Super admin',
  [AdminRole.Admin]: 'Admin',
};

export const ADMIN_ROLE_OPTIONS: LabelledOption<AdminRole>[] = Object.values(AdminRole).map(value => ({
  value,
  label: ADMIN_ROLE_LABEL[value],
}));

export const SOURCE_LABEL: Record<RecruitmentSource, string> = {
  [RecruitmentSource.TikTok]: 'TikTok',
  [RecruitmentSource.Facebook]: 'Facebook / Meta',
  [RecruitmentSource.Referral]: 'Professional referral',
  [RecruitmentSource.Recruiter]: 'Recruiter',
  [RecruitmentSource.Aggregator]: 'Aggregator',
  [RecruitmentSource.Influencer]: 'Influencer',
  [RecruitmentSource.Direct]: 'Direct',
  [RecruitmentSource.Other]: 'Other',
};

export const RECRUITMENT_SOURCE_OPTIONS: LabelledOption<RecruitmentSource>[] = Object.values(RecruitmentSource).map(value => ({
  value,
  label: SOURCE_LABEL[value],
}));

export const COOKING_FREQUENCY_LABEL: Record<CookingFrequency, string> = {
  [CookingFrequency.Never]: 'Never',
  [CookingFrequency.Occasionally]: 'Sometimes',
  [CookingFrequency.Frequently]: 'Often',
  [CookingFrequency.VeryFrequently]: 'Very often',
  [CookingFrequency.Daily]: 'Every day',
};

export const COOKING_FREQUENCY_OPTIONS: LabelledOption<CookingFrequency>[] = Object.values(CookingFrequency).map(value => ({
  value,
  label: COOKING_FREQUENCY_LABEL[value],
}));

export const YES_NO_OPTIONS: LabelledOption<boolean>[] = [
  { value: true, label: 'Yes' },
  { value: false, label: 'No' },
];

export const YES_NO_FILTER_OPTIONS: LabelledOption<YesNoFilter>[] = [
  { value: YesNoFilter.Yes, label: 'Yes' },
  { value: YesNoFilter.No, label: 'No' },
];

export const PLACED_STATES: PartnerState[] = [PartnerState.Placed, PartnerState.Joined];

export const MIN_PARTNER_AGE = 18;

export const MAX_PARTNER_AGE = 80;

export const PASSWORD_MIN_LENGTH = 8;

export const PHONE_PATTERN = /^\+[0-9][0-9\s()-]{6,18}$/;

export const SINGAPORE_DIAL_CODE = '+65';

export const SINGAPORE_PHONE_PATTERN = /^\+65\s?[89]\d{3}\s?\d{4}$/;

export const NON_DIGITS = /\D/g;

export const WHITESPACE = /\s/g;

export const LOCK_EXPIRED_LABEL = 'Expired';

export const LOCK_NO_EXPIRY_LABEL = 'No expiry';

export const LOCK_DAYS = 3;

export const HUB_NAME_MAX_LENGTH = 120;

export const HUB_NOTICE_DAYS = 14;

export const MINUTES_PER_HOUR = 60;

export const MINUTES_PER_DAY = 1440;

export const MS_PER_MINUTE = 60000;

export const FUNNEL_WEEK_DAYS = 7;

export const DATE_FORMAT = 'D MMM YYYY';

export const DAY_DATE_FORMAT = 'ddd, D MMM YYYY';

export const DATE_TIME_FORMAT = 'D MMM YYYY, HH:mm';

export const ISO_DATE_FORMAT = 'YYYY-MM-DD';

export const SAVED_SLOT_OUTCOMES: SlotRowOutcome[] = [SlotRowOutcome.Created, SlotRowOutcome.Updated];

export const ASSESSMENT_STAGES: AssessmentStage[] = [AssessmentStage.L1, AssessmentStage.L2, AssessmentStage.L3];

export const STAGE_LABEL: Record<AssessmentStage, string> = {
  [AssessmentStage.L1]: 'L1 English',
  [AssessmentStage.L2]: 'L2 Cleaning',
  [AssessmentStage.L3]: 'L3 MCQ',
};

export const ASSESSMENT_RESULT_TAG: Record<AssessmentResult, TagStyle> = {
  [AssessmentResult.Passed]: { label: 'Passed', color: 'success' },
  [AssessmentResult.Failed]: { label: 'Failed', color: 'error' },
};

export const PROGRESS_TAG: Record<CandidateProgress, TagStyle> = {
  [CandidateProgress.AwaitingL1]: { label: 'Awaiting L1' },
  [CandidateProgress.AwaitingL2]: { label: 'Awaiting L2', color: 'processing' },
  [CandidateProgress.AwaitingL3]: { label: 'Awaiting L3', color: 'processing' },
  [CandidateProgress.AwaitingVerification]: { label: 'Ready to confirm', color: 'warning' },
  [CandidateProgress.Verified]: { label: 'Verified', color: 'success' },
  [CandidateProgress.Failed]: { label: 'Failed', color: 'error' },
};

export const ASSESSMENT_COPY = {
  notTaken: 'Not taken yet',
  noNotes: 'No notes yet.',
  verifiedBy: (name: string, date: string) => `Verified by ${name} on ${date}`,
  verifiedByUpload: (date: string) => `Verified by admin upload on ${date}`,
  verifiedOn: (date: string) => `Verified on ${date}`,
};

export const PROGRESS_OPTIONS: LabelledOption<CandidateProgress>[] = Object.values(CandidateProgress).map(value => ({
  value,
  label: PROGRESS_TAG[value].label,
}));

/** Trainers and candidates outside Singapore and Myanmar share the "Others" area, which the business team calls Overseas. */
export const AREA_LABEL: Record<PartnerCountry, string> = {
  [PartnerCountry.Singapore]: 'Singapore',
  [PartnerCountry.Myanmar]: 'Myanmar',
  [PartnerCountry.Others]: 'Overseas',
};

export const AREA_OPTIONS: LabelledOption<PartnerCountry>[] = Object.values(PartnerCountry).map(value => ({ value, label: AREA_LABEL[value] }));

export const TRAINER_STATUS_TAG: Record<TrainerStatus, TagStyle> = {
  [TrainerStatus.Active]: { label: 'Active', color: 'success' },
  [TrainerStatus.Suspended]: { label: 'Suspended', color: 'error' },
};
