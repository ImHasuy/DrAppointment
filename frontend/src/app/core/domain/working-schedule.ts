import { TimeOfDay } from './time-of-day';
import { WorkingPeriod } from './working-period';

/** Opening hours of the practice: which weekdays, which periods, how long one slot is. */
export class WorkingSchedule {
  constructor(
    readonly periods: readonly WorkingPeriod[],
    readonly slotMinutes: number,
    /** `Date.getDay()` values; 1 = Monday … 5 = Friday. */
    private readonly workingWeekdays: ReadonlySet<number>,
  ) {}

  /** Monday–Friday, 08:00–12:00 and 13:00–15:00, 20 minute slots. */
  static createDefault(): WorkingSchedule {
    return new WorkingSchedule(
      [
        new WorkingPeriod('Délelőtt', TimeOfDay.of(8), TimeOfDay.of(12)),
        new WorkingPeriod('Délután', TimeOfDay.of(13), TimeOfDay.of(15)),
      ],
      20,
      new Set([1, 2, 3, 4, 5]),
    );
  }

  isWorkingWeekday(date: Date): boolean {
    return this.workingWeekdays.has(date.getDay());
  }

  slotsOf(period: WorkingPeriod): TimeOfDay[] {
    return period.slots(this.slotMinutes);
  }

  /** Every slot start time of a working day, in order. */
  allSlots(): TimeOfDay[] {
    return this.periods.flatMap((p) => this.slotsOf(p));
  }
}
