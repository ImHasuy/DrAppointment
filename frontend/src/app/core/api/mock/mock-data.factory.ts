import { WorkingSchedule } from '../../domain/working-schedule';
import { BookedAppointment, SpecialDay } from '../../models';
import { DateUtils } from '../../utils/date-utils';

/**
 * Dummy data used until the real backend endpoints are ready.
 * Delete the `mock` folder once `USE_MOCK_API` is switched off for good.
 */
export class MockDataFactory {
  /** How far ahead occupied slots are generated. */
  private static readonly MONTHS_AHEAD = 7;

  constructor(
    private readonly schedule: WorkingSchedule,
    private readonly today: Date = DateUtils.startOfDay(new Date()),
  ) {}

  /** A few fixed Hungarian holidays plus one relative day for demoing. */
  createSpecialDays(): SpecialDay[] {
    const year = this.today.getFullYear();
    return [
      { date: `${year}-12-24`, reason: 'Szenteste' },
      { date: `${year}-12-25`, reason: 'Karácsony' },
      { date: `${year}-12-26`, reason: 'Karácsony' },
      { date: `${year}-12-31`, reason: 'Szilveszter' },
      { date: `${year + 1}-01-01`, reason: 'Újév' },
      { date: `${year + 1}-03-15`, reason: 'Nemzeti ünnep' },
      { date: DateUtils.toDateKey(this.nextWorkingDay(4)), reason: 'Szakmai továbbképzés' },
    ];
  }

  /** Roughly a quarter of the slots are taken; one day is fully booked. */
  createAppointments(): BookedAppointment[] {
    const fullyBookedKey = DateUtils.toDateKey(this.nextWorkingDay(2));
    const end = DateUtils.addMonths(this.today, MockDataFactory.MONTHS_AHEAD);
    const result: BookedAppointment[] = [];

    for (let day = this.today; day < end; day = DateUtils.addDays(day, 1)) {
      if (!this.schedule.isWorkingWeekday(day)) continue;
      const key = DateUtils.toDateKey(day);
      for (const time of this.schedule.allSlots()) {
        if (key === fullyBookedKey || this.hash(`${key}T${time}`) % 4 === 0) {
          result.push({ id: `mock-${key}-${time}`, date: time.onDate(day).toISOString() });
        }
      }
    }
    return result;
  }

  private nextWorkingDay(offsetDays: number): Date {
    let day = DateUtils.addDays(this.today, offsetDays);
    while (!this.schedule.isWorkingWeekday(day)) day = DateUtils.addDays(day, 1);
    return day;
  }

  /** Deterministic hash, so the same slots stay "occupied" between reloads. */
  private hash(text: string): number {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
}
