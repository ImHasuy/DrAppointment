import { DayStatus } from '../../../../core/domain/availability';
import { HungarianDateFormat } from '../../../../core/utils/hungarian-date-format';

/** One cell of the calendar grid. */
export class CalendarDay {
  constructor(
    readonly date: Date,
    readonly status: DayStatus,
    readonly isToday: boolean,
    readonly isSelected: boolean,
    private readonly specialReason: string | null,
  ) {}

  get dayOfMonth(): number {
    return this.date.getDate();
  }

  get isSelectable(): boolean {
    return this.status === 'available';
  }

  /** Hungarian reason why it can't be chosen, or `null` if it can. */
  get unavailableReason(): string | null {
    switch (this.status) {
      case 'past':
        return 'Elmúlt nap';
      case 'weekend':
        return 'Hétvége – nincs rendelés';
      case 'special':
        return `Nincs rendelés: ${this.specialReason}`;
      case 'full':
        return 'Nincs szabad időpont';
      default:
        return null;
    }
  }

  get ariaLabel(): string {
    const label = HungarianDateFormat.long(this.date);
    return this.unavailableReason ? `${label} – ${this.unavailableReason}` : label;
  }
}
