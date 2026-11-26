/** Local-calendar date helpers (no timezone shifts). */
export class DateUtils {
  private constructor() {}

  /** Local calendar date as `YYYY-MM-DD`. */
  static toDateKey(date: Date): string {
    return `${date.getFullYear()}-${DateUtils.pad(date.getMonth() + 1)}-${DateUtils.pad(date.getDate())}`;
  }

  static startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  static startOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  static endOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
  }

  static addDays(date: Date, days: number): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  }

  static addMonths(date: Date, months: number): Date {
    return new Date(date.getFullYear(), date.getMonth() + months, 1);
  }

  static isSameDay(a: Date, b: Date): boolean {
    return DateUtils.toDateKey(a) === DateUtils.toDateKey(b);
  }

  /** Every day of the month that `date` is in. */
  static daysOfMonth(date: Date): Date[] {
    const count = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    return Array.from({ length: count }, (_, i) => new Date(date.getFullYear(), date.getMonth(), i + 1));
  }

  static pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
