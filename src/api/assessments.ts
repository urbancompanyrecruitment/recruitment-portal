import { AssessedCandidate, CandidateNote, CandidateProfile } from '@/domain/interface';
import { toQuery } from './candidates';
import { API_PATH } from './constant';
import { request, requestText } from './http';
import { AssessmentInput, TrainerCandidateFilters } from './interface';

export const listTrainerCandidates = (filters: TrainerCandidateFilters): Promise<AssessedCandidate[]> =>
  request<AssessedCandidate[]>(`${API_PATH.trainerCandidates}${toQuery(filters)}`);

export const exportTrainerCandidatesCsv = (filters: TrainerCandidateFilters): Promise<string> =>
  requestText(`${API_PATH.trainerCandidatesCsv}${toQuery(filters)}`);

export const getTrainerCandidate = (candidateId: string): Promise<CandidateProfile> =>
  request<CandidateProfile>(API_PATH.trainerCandidate(candidateId));

export const recordAssessment = (candidateId: string, input: AssessmentInput): Promise<CandidateProfile> =>
  request<CandidateProfile>(API_PATH.trainerAssessments(candidateId), { method: 'POST', body: input });

export const confirmUcVerified = (candidateId: string): Promise<CandidateProfile> =>
  request<CandidateProfile>(API_PATH.trainerVerify(candidateId), { method: 'POST' });

export const addCandidateNote = (candidateId: string, body: string): Promise<CandidateNote[]> =>
  request<CandidateNote[]>(API_PATH.trainerNotes(candidateId), { method: 'POST', body: { body } });

export const assignCandidateTrainer = (candidateId: string, trainerId: string | null): Promise<AssessedCandidate> =>
  request<AssessedCandidate>(API_PATH.assignTrainer(candidateId), { method: 'PUT', body: { trainerId } });

export const listCandidateNotes = (candidateId: string): Promise<CandidateNote[]> => request<CandidateNote[]>(API_PATH.adminCandidateNotes(candidateId));
