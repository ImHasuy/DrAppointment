import { TimeOfDay } from './time-of-day';

export type SlotStatus = 'free' | 'booked' | 'past';

/** One bookable slot of a specific day. */
export class TimeSlot {
  constructor(
    readonly time: TimeOfDay,
    readonly status: SlotStatus,
  ) {}

  get isAvailable(): boolean {
    return this.status === 'free';
  }

  /** Hungarian reason why it can't be chosen, or `null` if it can. */
  get unavailableReason(): string | null {
    switch (this.status) {
      case 'booked':
        return 'Foglalt';
      case 'past':
        return 'Elmúlt';
      default:
        return null;
    }
  }
}
