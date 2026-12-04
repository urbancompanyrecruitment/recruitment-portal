import { RegistrationCopy, RegistrationMode } from './interface';

export const SLOT_DAY_FORMAT = 'ddd, D MMM';

export const NAME_PART_MAX_LENGTH = 59;

/** Same limit as the backend referrer_name column. */
export const HEARD_ABOUT_MAX_LENGTH = 120;

/** Long question on a full-width row; the control keeps the half width of the fields above it. */
export const COOKING_WRAPPER_COL = { xs: 24, md: 12 };

export const PRIMARY_PHONE_ERROR = 'Use + and country code, e.g. +65 9123 4567';

export const SINGAPORE_PHONE_ERROR = 'Use a Singapore mobile number, e.g. +65 9123 4567';

export const FILL_IN_ERROR = 'Please fill this in';

export const CHOOSE_ONE_ERROR = 'Please choose one';

export const CONSENT_ERROR = 'Please tick this box to apply';

export const INTERVIEW_SLOT_ERROR = 'Please choose an assessment date and time';

/** Candidates living outside Singapore and Myanmar sign up without a slot; the team contacts them. */
export const NO_INTERVIEW_CITY = {
  placeholder: 'Not applicable',
  hint: 'We will contact you about the next steps.',
};

export const CHOOSE_CITY_MESSAGE = 'Choose a city to see the next available times and the address.';

export const CENTRE_ADDRESS_TITLE = (cityName: string): string => `${cityName} Address`;

export const NO_SLOTS_MESSAGE = 'No slots are available in the next days. Please try again later or choose another city.';

export const INTERVIEW_CITY_HINT = {
  noCountry: 'Choose the current country first.',
  country: 'Centres in the current country are listed. Pick the closest one.',
  single: 'This is where your assessment will be. Choose a time below.',
};

/** Asked only when a recruiter registers a candidate; candidates applying themselves are not asked. */
export const SINGAPORE_PHONE_COPY = {
  label: 'Singapore mobile number',
  hint: 'Optional. Needed before the candidate can start work; the team can add it later.',
  copyPrimaryLabel: 'The primary number is the Singapore number',
};

export const HEARD_ABOUT = {
  label: 'How did you hear about this job?',
  hint: 'If another cleaner referred you, please write their full name',
};

export const REGISTRATION_COPY: Record<RegistrationMode, RegistrationCopy> = {
  [RegistrationMode.Partner]: {
    detailsTitle: 'Your details',
    interviewTitle: 'Your assessment slot',
    lastNameHint: 'You will use your full name and your mobile number to sign in.',
    primaryPhoneHint: 'Start with your country code, e.g. +65, +95. Number must be on WhatsApp.',
    dogsLabel: 'Are you OK working in a home with dogs?',
    deepCleaningLabel: 'Do you have Deep Cleaning experience?',
    cookingLabel: 'How often did you cook in your previous job?',
    consent: 'I agree that my details will be collected and used for my job application.',
    termsNote: 'By applying, you agree to the',
    submit: 'Submit application →',
    slotNotice: 'Your assessment time is confirmed when you submit. We will contact you before the assessment.',
  },
  [RegistrationMode.Recruiter]: {
    detailsTitle: 'Candidate details',
    interviewTitle: 'Candidate interview',
    lastNameHint: 'The candidate signs in with their mobile number and full name.',
    primaryPhoneHint: 'Include the country code. The candidate signs in with this number and the team contacts them on it.',
    dogsLabel: 'Comfortable around dogs?',
    deepCleaningLabel: 'Deep-cleaning experience?',
    cookingLabel: 'How often did the candidate cook in previous work?',
    consent: 'The candidate consents to these details being collected and to being registered as a candidate.',
    termsNote: 'By registering the candidate you confirm that they accept the',
    submit: 'Register candidate →',
    slotNotice: 'The assessment time is confirmed when you submit. We will contact the candidate before the assessment.',
  },
};
