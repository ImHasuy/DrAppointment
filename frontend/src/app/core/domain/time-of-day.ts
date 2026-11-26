import { DateUtils } from '../utils/date-utils';

/** An immutable wall-clock time (`HH:mm`) without a date. */
export class TimeOfDay {
  private constructor(readonly totalMinutes: number) {}

  static of(hours: number, minutes = 0): TimeOfDay {
    return new TimeOfDay(hours * 60 + minutes);
  }

  /** Parses `HH:mm`. */
  static parse(value: string): TimeOfDay {
    const match = /^(\d{1,2}):(\d{2})$/.exec(value);
    if (!match) throw new Error(`Invalid time: "${value}"`);
    return TimeOfDay.of(Number(match[1]), Number(match[2]));
  }

  static fromDate(date: Date): TimeOfDay {
    return TimeOfDay.of(date.getHours(), date.getMinutes());
  }

  get hours(): number {
    return Math.floor(this.totalMinutes / 60);
  }

  get minutes(): number {
    return this.totalMinutes % 60;
  }

  plusMinutes(minutes: number): TimeOfDay {
    return new TimeOfDay(this.totalMinutes + minutes);
  }

  isBefore(other: TimeOfDay): boolean {
    return this.totalMinutes < other.totalMinutes;
  }

  equals(other: TimeOfDay | null | undefined): boolean {
    return !!other && other.totalMinutes === this.totalMinutes;
  }

  /** This time on the given local calendar day. */
  onDate(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), this.hours, this.minutes);
  }

  toString(): string {
    return `${DateUtils.pad(this.hours)}:${DateUtils.pad(this.minutes)}`;
  }
}
