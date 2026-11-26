import { TimeOfDay } from './time-of-day';

/** A continuous block of opening hours, e.g. 08:00–12:00. `end` is exclusive. */
export class WorkingPeriod {
  constructor(
    readonly label: string,
    readonly start: TimeOfDay,
    readonly end: TimeOfDay,
  ) {}

  get range(): string {
    return `${this.start}–${this.end}`;
  }

  /** Slot start times; the last slot must finish by `end`. */
  slots(slotMinutes: number): TimeOfDay[] {
    const result: TimeOfDay[] = [];
    for (let t = this.start; !this.end.isBefore(t.plusMinutes(slotMinutes)); t = t.plusMinutes(slotMinutes)) {
      result.push(t);
    }
    return result;
  }
}
