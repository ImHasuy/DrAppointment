import { BookedAppointment, SpecialDay } from '../models';
import { DateUtils } from '../utils/date-utils';
import { TimeOfDay } from './time-of-day';
import { TimeSlot } from './time-slot';
import { WorkingPeriod } from './working-period';
import { WorkingSchedule } from './working-schedule';

export type DayStatus = 'available' | 'past' | 'weekend' | 'special' | 'full';

export interface PeriodSlots {
  period: WorkingPeriod;
  slots: TimeSlot[];
}

/**
 * Answers "can this day / this slot be booked?" from the schedule,
 * the already booked appointments and the special (no-work) days.
 */
export class Availability {
  /** `YYYY-MM-DD` -> occupied `HH:mm` slots. */
  private readonly booked = new Map<string, Set<string>>();
  /** `YYYY-MM-DD` -> reason. */
  private readonly specialDays = new Map<string, string>();

  constructor(
    private readonly schedule: WorkingSchedule,
    appointments: readonly BookedAppointment[] = [],
    specialDays: readonly SpecialDay[] = [],
    private readonly now: Date = new Date(),
  ) {
    for (const appointment of appointments) {
      const start = new Date(appointment.date);
      const key = DateUtils.toDateKey(start);
      if (!this.booked.has(key)) this.booked.set(key, new Set());
      this.booked.get(key)!.add(TimeOfDay.fromDate(start).toString());
    }
    for (const day of specialDays) {
      this.specialDays.set(day.date, day.reason);
    }
  }

  specialReason(date: Date): string | null {
    return this.specialDays.get(DateUtils.toDateKey(date)) ?? null;
  }

  slot(date: Date, time: TimeOfDay): TimeSlot {
    if (this.booked.get(DateUtils.toDateKey(date))?.has(time.toString())) return new TimeSlot(time, 'booked');
    if (time.onDate(date) <= this.now) return new TimeSlot(time, 'past');
    return new TimeSlot(time, 'free');
  }

  slotsByPeriod(date: Date): PeriodSlots[] {
    return this.schedule.periods.map((period) => ({
      period,
      slots: this.schedule.slotsOf(period).map((time) => this.slot(date, time)),
    }));
  }

  freeSlotCount(date: Date): number {
    return this.schedule.allSlots().filter((time) => this.slot(date, time).isAvailable).length;
  }

  dayStatus(date: Date): DayStatus {
    if (date < DateUtils.startOfDay(this.now)) return 'past';
    if (!this.schedule.isWorkingWeekday(date)) return 'weekend';
    if (this.specialReason(date)) return 'special';
    if (this.freeSlotCount(date) === 0) return 'full';
    return 'available';
  }
}
