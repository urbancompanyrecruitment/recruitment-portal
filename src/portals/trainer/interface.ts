import { AssessmentResult, AssessedCandidate, InterviewSlot } from '@/domain/interface';

export interface TrainerLoginFormValues {
  email: string;
  password: string;
}

export interface AssessmentFormValues {
  result: AssessmentResult;
  comments?: string;
}

export interface NoteFormValues {
  body: string;
}

export interface ScheduledCandidate {
  candidate: AssessedCandidate;
  slot: InterviewSlot;
}
