import dayjs from 'dayjs';
import { FUNNEL_WEEK_DAYS, PLACED_STATES } from './constant';
import { AssessedCandidate, AssessmentResult, AssessmentStage, ChannelFunnelRow } from './interface';

const passedStage = (candidates: AssessedCandidate[], stage: AssessmentStage): number =>
  candidates.filter(candidate => candidate.assessments.some(item => item.stage === stage && item.result === AssessmentResult.Passed)).length;

export const buildChannelFunnel = (candidates: AssessedCandidate[], weekStart: string): ChannelFunnelRow[] => {
  const start = dayjs(weekStart).startOf('day');
  const end = start.add(FUNNEL_WEEK_DAYS, 'day');
  const cohort = candidates.filter(
    candidate => !dayjs(candidate.createdAt).isBefore(start) && dayjs(candidate.createdAt).isBefore(end),
  );
  const sources = [...new Set(cohort.map(candidate => candidate.source))];

  return sources.map(source => {
    const channel = cohort.filter(candidate => candidate.source === source);
    const verified = channel.filter(candidate => candidate.verified).length;

    return {
      source,
      signups: channel.length,
      withSingaporePhone: channel.filter(candidate => candidate.hasSingaporePhone).length,
      l1Passed: passedStage(channel, AssessmentStage.L1),
      l2Passed: passedStage(channel, AssessmentStage.L2),
      l3Passed: passedStage(channel, AssessmentStage.L3),
      verified,
      placed: channel.filter(candidate => PLACED_STATES.includes(candidate.state)).length,
      conversion: Math.round((verified / channel.length) * 100),
    };
  });
};
