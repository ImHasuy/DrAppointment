import { Availability } from './availability';
import { TimeOfDay } from './time-of-day';
import { WorkingSchedule } from './working-schedule';

describe('Availability', () => {
  const schedule = WorkingSchedule.createDefault();
  const now = new Date(2026, 10, 16, 9, 0); // hétfő 09:00
  const tuesday = new Date(2026, 10, 17);

  it('marks booked and past slots as unavailable', () => {
    const availability = new Availability(
      schedule,
      [{ id: '1', date: TimeOfDay.of(10, 20).onDate(tuesday).toISOString() }],
      [],
      now,
    );
    expect(availability.slot(tuesday, TimeOfDay.of(10, 20)).status).toBe('booked');
    expect(availability.slot(tuesday, TimeOfDay.of(10, 40)).status).toBe('free');
    expect(availability.slot(new Date(2026, 10, 16), TimeOfDay.of(8, 40)).status).toBe('past');
    expect(availability.freeSlotCount(tuesday)).toBe(17);
  });

  it('derives the status of a day', () => {
    const fullyBooked = schedule.allSlots().map((t, i) => ({ id: String(i), date: t.onDate(tuesday).toISOString() }));
    const availability = new Availability(
      schedule,
      fullyBooked,
      [{ date: '2026-11-18', reason: 'Továbbképzés' }],
      now,
    );
    expect(availability.dayStatus(new Date(2026, 10, 13))).toBe('past');
    expect(availability.dayStatus(tuesday)).toBe('full');
    expect(availability.dayStatus(new Date(2026, 10, 18))).toBe('special');
    expect(availability.specialReason(new Date(2026, 10, 18))).toBe('Továbbképzés');
    expect(availability.dayStatus(new Date(2026, 10, 19))).toBe('available');
    expect(availability.dayStatus(new Date(2026, 10, 21))).toBe('weekend');
  });
});
