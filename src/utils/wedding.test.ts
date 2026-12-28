import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WEDDING_DETAILS,
  buildCalendarIcs,
  buildGoogleCalendarUrl,
  formatIcsDateUtc,
  getCountdownBreakdown,
} from './wedding';

test('wedding details match the pinned PDF accurately', () => {
  assert.equal(WEDDING_DETAILS.hosts, 'Mr. Aboobacker & Mrs. Rukhiya');
  assert.equal(WEDDING_DETAILS.groomFullName, 'Ashfaque S M');
  assert.equal(WEDDING_DETAILS.brideFullName, 'Rida Fathima P M');
  assert.equal(WEDDING_DETAILS.brideParents, 'D/o Mr. Sidique & Mrs. Raseena');
  assert.equal(WEDDING_DETAILS.dateNumeric, '25.01.2027');
  assert.equal(WEDDING_DETAILS.hijriDate, '1448 Sha’aban 17');
  assert.equal(WEDDING_DETAILS.timeRange, '4:00 PM to 10:00 PM');
  assert.equal(
    WEDDING_DETAILS.googleMapsUrl,
    'https://maps.app.goo.gl/iSXYxhDi6m1hhSjg8?g_st=ic',
  );
  assert.equal(
    WEDDING_DETAILS.compliments,
    'With best compliments from: Shaheena, Sajeena & Families',
  );
});

test('countdown breakdown computes exact remaining days, hours, minutes, seconds', () => {
  const startMs = Date.parse('2027-01-25T16:00:00+05:30');
  const endMs = Date.parse('2027-01-25T22:00:00+05:30');
  const offset =
    2 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000 + 9 * 60 * 1000 + 3 * 1000;
  const result = getCountdownBreakdown(startMs - offset, startMs, endMs);

  assert.equal(result.phase, 'upcoming');
  assert.equal(result.days, '02');
  assert.equal(result.hours, '05');
  assert.equal(result.minutes, '09');
  assert.equal(result.seconds, '03');
  assert.equal(result.totalMsRemaining, offset);
});

test('countdown handles exact start (live) and after end (past)', () => {
  const startMs = Date.parse('2027-01-25T16:00:00+05:30');
  const endMs = Date.parse('2027-01-25T22:00:00+05:30');

  const live = getCountdownBreakdown(startMs + 60_000, startMs, endMs);
  assert.equal(live.phase, 'live');
  assert.equal(live.totalMsRemaining, 0);

  const past = getCountdownBreakdown(endMs, startMs, endMs);
  assert.equal(past.phase, 'past');
  assert.equal(past.days, '00');
  assert.equal(past.seconds, '00');
});

test('ICS formatting converts IST reception window to exact UTC timestamps', () => {
  const startMs = Date.parse(WEDDING_DETAILS.eventStartIso);
  const endMs = Date.parse(WEDDING_DETAILS.eventEndIso);

  assert.equal(formatIcsDateUtc(startMs), '20270125T103000Z');
  assert.equal(formatIcsDateUtc(endMs), '20270125T163000Z');

  const ics = buildCalendarIcs(WEDDING_DETAILS, Date.parse('2026-12-28T00:00:00Z'));
  assert.ok(ics.includes('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('DTSTART:20270125T103000Z\r\n'));
  assert.ok(ics.includes('DTEND:20270125T163000Z\r\n'));
  assert.ok(ics.includes('Ashfaque & Rida — Wedding Reception'));
  assert.ok(ics.includes(WEDDING_DETAILS.googleMapsUrl));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
});

test('Google Calendar URL embeds exact dates and location', () => {
  const url = buildGoogleCalendarUrl(WEDDING_DETAILS);
  assert.ok(url.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(url.includes('20270125T103000Z%2F20270125T163000Z'));
  assert.ok(url.includes('Pallipoyil'));
});
