import { Component, computed, input, output } from '@angular/core';
import { Availability } from '../../../../core/domain/availability';
import { DateUtils } from '../../../../core/utils/date-utils';
import { HungarianDateFormat } from '../../../../core/utils/hungarian-date-format';
import { CalendarDay } from './calendar-day';
import { CalendarGrid } from './calendar-grid';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.html',
})
export class Calendar {
  /** First day of the displayed month. */
  readonly month = input.required<Date>();
  readonly availability = input.required<Availability>();
  readonly selected = input<Date | null>(null);
  readonly loading = input(false);
  /** How many months ahead the user may navigate. */
  readonly maxMonthsAhead = input(6);

  readonly dateSelected = output<Date>();
  readonly monthChange = output<Date>();

  protected readonly weekdayLabels = CalendarGrid.WEEKDAY_LABELS;
  private readonly firstMonth = DateUtils.startOfMonth(new Date());

  protected readonly title = computed(() => HungarianDateFormat.month(this.month()));
  protected readonly grid = computed(() => new CalendarGrid(this.month(), this.availability(), this.selected()));
  protected readonly canGoBack = computed(() => this.month() > this.firstMonth);
  protected readonly canGoForward = computed(
    () => this.month() < DateUtils.addMonths(this.firstMonth, this.maxMonthsAhead()),
  );

  protected cellClass(day: CalendarDay): string {
    if (day.isSelected) return 'bg-teal-600 text-white shadow-md shadow-teal-600/30';
    switch (day.status) {
      case 'special':
        return 'cursor-not-allowed bg-amber-50 text-amber-700 line-through decoration-amber-400';
      case 'full':
        return 'cursor-not-allowed bg-rose-50 text-rose-400';
      case 'available':
        return 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-teal-50 hover:ring-teal-300';
      default:
        return 'cursor-not-allowed text-slate-300';
    }
  }

  protected prev(): void {
    if (this.canGoBack()) this.monthChange.emit(DateUtils.addMonths(this.month(), -1));
  }

  protected next(): void {
    if (this.canGoForward()) this.monthChange.emit(DateUtils.addMonths(this.month(), 1));
  }

  protected pick(day: CalendarDay): void {
    if (day.isSelectable && !this.loading()) this.dateSelected.emit(day.date);
  }
}
