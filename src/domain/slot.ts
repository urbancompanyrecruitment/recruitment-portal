import dayjs from 'dayjs';
import { DAY_DATE_FORMAT, INTERVIEW_TIME_ZONE, SLOT_ID_SEPARATOR } from './constant';
import { InterviewCity, InterviewSlot } from './interface';

export const findCity = (cities: InterviewCity[], cityKey: string | undefined): InterviewCity | undefined =>
  cities.find(city => city.key === cityKey);

export const parseSlotId = (slotId: string, timeZone = INTERVIEW_TIME_ZONE): InterviewSlot | undefined => {
  const [cityKey, date, time] = slotId.split(SLOT_ID_SEPARATOR);

  if (!cityKey || !date || !time) return undefined;

  return { id: slotId, cityKey, date, time, timeZone, capacity: 0 };
};

export const formatSlotDay = (slot: InterviewSlot): string => dayjs(slot.date).format(DAY_DATE_FORMAT);

export const formatSlotTime = (slot: InterviewSlot): string => `${slot.time} · ${slot.timeZone}`;

export const formatSlot = (slot: InterviewSlot): string => `${formatSlotDay(slot)} · ${formatSlotTime(slot)}`;

/** "Asia/Singapore" → "Singapore time": candidates read the centre's local time by city name. */
export const formatTimeZone = (timeZone: string): string => `${timeZone.split('/').pop()?.replaceAll('_', ' ')} time`;

export const formatCandidateSlot = (slot: InterviewSlot): string => `${formatSlotDay(slot)} · ${slot.time} (${formatTimeZone(slot.timeZone)})`;

/** Today's date at the interview centre (YYYY-MM-DD); the browser's own date can already be tomorrow or still yesterday there. */
export const todayIn = (timeZone: string): string => new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date());
