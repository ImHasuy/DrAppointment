import { Availability } from '../../../../core/domain/availability';
import { DateUtils } from '../../../../core/utils/date-utils';
import { CalendarDay } from './calendar-day';

/** A month laid out in Monday-first weeks; `null` cells pad the first week. */
export class CalendarGrid {
  static readonly WEEKDAY_LABELS = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'] as const;

  readonly cells: readonly (CalendarDay | null)[];

  constructor(month: Date, availability: Availability, selected: Date | null, today = new Date()) {
    const padding = (month.getDay() + 6) % 7; // Monday = 0
    const days = DateUtils.daysOfMonth(month).map(
      (date) =>
        new CalendarDay(
          date,
          availability.dayStatus(date),
          DateUtils.isSameDay(date, today),
          !!selected && DateUtils.isSameDay(date, selected),
          availability.specialReason(date),
        ),
    );
    this.cells = [...Array.from({ length: padding }, () => null), ...days];
  }
}
