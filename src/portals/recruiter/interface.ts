import { Dayjs } from 'dayjs';
import { AvailableCandidate } from '@/api/interface';
import { ReservationStatus, YesNoFilter } from '@/domain/interface';

export enum ProfileSort {
  Verified = 'verified',
  Name = 'name',
}

export enum DashboardMetric {
  Available = 'available',
  Awaiting = 'awaiting',
  Placed = 'placed',
}

export enum CandidateTab {
  All = 'all',
  Awaiting = 'awaiting',
  Placed = 'placed',
  JoiningSoon = 'joining-soon',
}

export interface ProfileFilters {
  search: string;
  country?: string;
  nationality?: string;
  deepCleaning?: YesNoFilter;
  comfortableWithDogs?: YesNoFilter;
  singaporePhone?: YesNoFilter;
  sort: ProfileSort;
}

export type ProfileComparator = (a: AvailableCandidate, b: AvailableCandidate) => number;

export interface DashboardStat {
  metric: DashboardMetric;
  label: string;
  hint: string;
  to: string;
}

export interface WorkflowStep {
  title: string;
  description: string;
}

export interface CandidateTabConfig {
  key: CandidateTab;
  label: string;
  status?: ReservationStatus;
  joiningSoon?: boolean;
}

export interface PlacementFormValues {
  startDate: Dayjs;
  aggregatorId: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface SignUpFormValues extends LoginFormValues {
  name: string;
  company: string;
  confirmPassword: string;
}

export interface AccountStatusCopy {
  status: 'info' | 'warning';
  title: string;
  message: string;
}

export interface StartDateEditorProps {
  candidateId: string;
  startDate?: string;
  editable: boolean;
}

export interface HubEditorProps {
  candidateId: string;
  hubName?: string;
  editable: boolean;
}

export interface StartDateRequestAlertProps {
  candidateId: string;
  requestedStartDate: string;
}

export interface StartDateFormValues {
  startDate: Dayjs;
}

export interface HubFormValues {
  hubName: string;
}
