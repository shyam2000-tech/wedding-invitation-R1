export interface WeddingDetails {
  bismillahEn: readonly [string, string];
  hosts: string;
  hostsAddress: string;
  invitationLead: string;
  invitationRelation: string;
  groomFullName: string;
  groomShortName: string;
  brideFullName: string;
  brideShortName: string;
  brideParents: string;
  brideAddress: string;
  occasion: string;
  dayOfWeek: string;
  dateNumeric: string;
  dateLong: string;
  hijriDate: string;
  timeRange: string;
  timeZoneLabel: string;
  venueTitle: string;
  venueAddress: string;
  venueFullCopyAddress: string;
  googleMapsUrl: string;
  compliments: string;
  eventStartIso: string;
  eventEndIso: string;
  assets: {
    bismillah: string;
    arabicMonogram: string;
    venueQr: string;
    archScene: string;
    archSceneWide: string;
    sanctuaryDoors: string;
    sanctuaryDoorsWide: string;
    weddingSong: string;
  };
}

export const WEDDING_DETAILS: WeddingDetails = {
  bismillahEn: [
    'In the Name of Allah',
    'The Most Gracious, The Most Merciful',
  ],
  hosts: 'Mr. Aboobacker & Mrs. Rukhiya',
  hostsAddress: 'Shaheena Manzil (H), ‘Kadungoth’, Pallipoyil, Chelannur',
  invitationLead: 'Cordially invite you and your family to the Wedding Reception',
  invitationRelation: 'of our beloved son',
  groomFullName: 'Ashfaque S M',
  groomShortName: 'Ashfaque',
  brideFullName: 'Rida Fathima P M',
  brideShortName: 'Rida',
  brideParents: 'D/o Mr. Sidique & Mrs. Raseena',
  brideAddress: 'Paratholi Meethal, Kannankara, Chelannur',
  occasion: 'Wedding Reception',
  dayOfWeek: 'Monday',
  dateNumeric: '25.01.2027',
  dateLong: '25 January 2027',
  hijriDate: '1448 Sha’aban 17',
  timeRange: '4:00 PM to 10:00 PM',
  timeZoneLabel: 'IST',
  venueTitle: 'Groom’s Residence',
  venueAddress: 'Shaheena Manzil (H), ‘Kadungoth’, Pallipoyil, Chelannur',
  venueFullCopyAddress:
    'Groom’s Residence — Shaheena Manzil (H), ‘Kadungoth’, Pallipoyil, Chelannur',
  googleMapsUrl: 'https://maps.app.goo.gl/iSXYxhDi6m1hhSjg8?g_st=ic',
  compliments: 'With best compliments from: Shaheena, Sajeena & Families',
  // Monday, 25 January 2027, 4:00 PM to 10:00 PM IST (UTC+05:30)
  eventStartIso: '2027-01-25T16:00:00+05:30',
  eventEndIso: '2027-01-25T22:00:00+05:30',
  assets: {
    bismillah: '/assets/invitation/bismillah.png',
    arabicMonogram: '/assets/invitation/arabic-monogram.png',
    venueQr: '/assets/invitation/venue-qr.png',
    archScene: '/assets/invitation/arch-scene.jpg',
    archSceneWide: '/assets/invitation/arch-scene-wide.jpg',
    sanctuaryDoors: '/assets/invitation/sanctuary-doors.jpg',
    sanctuaryDoorsWide: '/assets/invitation/sanctuary-doors-wide.jpg',
    weddingSong: '/assets/invitation/wedding-song.mp3',
  },
};

export type CountdownPhase = 'upcoming' | 'live' | 'past';

export interface CountdownBreakdown {
  phase: CountdownPhase;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalMsRemaining: number;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function getCountdownBreakdown(
  nowMs: number,
  eventStartMs: number = Date.parse(WEDDING_DETAILS.eventStartIso),
  eventEndMs: number = Date.parse(WEDDING_DETAILS.eventEndIso),
): CountdownBreakdown {
  if (nowMs >= eventEndMs) {
    return {
      phase: 'past',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      totalMsRemaining: 0,
    };
  }

  if (nowMs >= eventStartMs) {
    return {
      phase: 'live',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      totalMsRemaining: 0,
    };
  }

  const remaining = Math.max(0, eventStartMs - nowMs);
  const days = Math.floor(remaining / MS_PER_DAY);
  const hours = Math.floor((remaining % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remaining % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remaining % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    phase: 'upcoming',
    days: padTwo(days),
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
    totalMsRemaining: remaining,
  };
}

export function formatIcsDateUtc(timestampMs: number): string {
  const iso = new Date(timestampMs).toISOString();
  // Convert YYYY-MM-DDTHH:mm:ss.sssZ -> YYYYMMDDTHHmmssZ
  return iso.replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildCalendarIcs(
  details: WeddingDetails = WEDDING_DETAILS,
  dtStampMs: number = Date.now(),
): string {
  const startMs = Date.parse(details.eventStartIso);
  const endMs = Date.parse(details.eventEndIso);
  const summary = `${details.groomShortName} & ${details.brideShortName} — ${details.occasion}`;
  const description = [
    `${details.hosts} cordially invite you and your family to the ${details.occasion} of ${details.groomFullName} & ${details.brideFullName}.`,
    `Islamic Date: ${details.hijriDate}`,
    `Directions: ${details.googleMapsUrl}`,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ashfaque and Rida Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:ashfaque-rida-20270125@wedding-invitation',
    `DTSTAMP:${formatIcsDateUtc(dtStampMs)}`,
    `DTSTART:${formatIcsDateUtc(startMs)}`,
    `DTEND:${formatIcsDateUtc(endMs)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(details.venueFullCopyAddress)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `URL:${details.googleMapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function buildGoogleCalendarUrl(details: WeddingDetails = WEDDING_DETAILS): string {
  const startMs = Date.parse(details.eventStartIso);
  const endMs = Date.parse(details.eventEndIso);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${details.groomShortName} & ${details.brideShortName} — ${details.occasion}`,
    dates: `${formatIcsDateUtc(startMs)}/${formatIcsDateUtc(endMs)}`,
    location: details.venueFullCopyAddress,
    details: `${details.hosts} cordially invite you and your family to the ${details.occasion} of ${details.groomFullName} & ${details.brideFullName} (${details.hijriDate}). Directions: ${details.googleMapsUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
