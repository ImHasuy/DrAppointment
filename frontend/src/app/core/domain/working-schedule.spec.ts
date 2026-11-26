import { TimeOfDay } from './time-of-day';
import { WorkingSchedule } from './working-schedule';

describe('WorkingSchedule', () => {
  const schedule = WorkingSchedule.createDefault();

  it('generates 20 minute slots that end before the period end', () => {
    const afternoon = schedule.periods[1];
    expect(schedule.slotsOf(afternoon).map(String)).toEqual(['13:00', '13:20', '13:40', '14:00', '14:20', '14:40']);
  });

  it('generates the full working day (08-12 and 13-15)', () => {
    const slots = schedule.allSlots().map(String);
    expect(slots.length).toBe(18);
    expect(slots[0]).toBe('08:00');
    expect(slots).toContain('11:40');
    expect(slots).not.toContain('12:00');
    expect(slots.at(-1)).toBe('14:40');
  });

  it('only treats Monday to Friday as working days', () => {
    expect(schedule.isWorkingWeekday(new Date(2026, 10, 16))).toBe(true); // hétfő
    expect(schedule.isWorkingWeekday(new Date(2026, 10, 20))).toBe(true); // péntek
    expect(schedule.isWorkingWeekday(new Date(2026, 10, 21))).toBe(false); // szombat
    expect(schedule.isWorkingWeekday(new Date(2026, 10, 22))).toBe(false); // vasárnap
  });
});

describe('TimeOfDay', () => {
  it('parses, formats and places itself on a local date', () => {
    const time = TimeOfDay.parse('08:40');
    expect(time.toString()).toBe('08:40');
    const date = time.onDate(new Date(2026, 0, 5));
    expect(date.getDate()).toBe(5);
    expect(date.getHours()).toBe(8);
    expect(date.getMinutes()).toBe(40);
  });
});
