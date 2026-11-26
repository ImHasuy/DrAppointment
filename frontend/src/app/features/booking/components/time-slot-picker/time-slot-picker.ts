import { Component, computed, input, output } from '@angular/core';
import { Availability } from '../../../../core/domain/availability';
import { TimeOfDay } from '../../../../core/domain/time-of-day';
import { TimeSlot } from '../../../../core/domain/time-slot';
import { HungarianDateFormat } from '../../../../core/utils/hungarian-date-format';

/** Shows the morning / afternoon slots of one day; occupied and past slots are disabled. */
@Component({
  selector: 'app-time-slot-picker',
  templateUrl: './time-slot-picker.html',
})
export class TimeSlotPicker {
  readonly date = input.required<Date>();
  readonly availability = input.required<Availability>();
  readonly selected = input<TimeOfDay | null>(null);
  readonly disabled = input(false);

  readonly timeSelected = output<TimeOfDay>();

  protected readonly dateLabel = computed(() => HungarianDateFormat.long(this.date()));
  protected readonly periods = computed(() => this.availability().slotsByPeriod(this.date()));
  protected readonly freeCount = computed(() => this.availability().freeSlotCount(this.date()));

  protected isSelected(slot: TimeSlot): boolean {
    return slot.time.equals(this.selected());
  }

  protected slotClass(slot: TimeSlot): string {
    if (this.isSelected(slot)) return 'bg-teal-600 text-white shadow-md shadow-teal-600/30';
    if (!slot.isAvailable) return 'cursor-not-allowed bg-slate-100 text-slate-400 line-through';
    return 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-teal-50 hover:ring-teal-300';
  }

  protected ariaLabel(slot: TimeSlot): string {
    return slot.unavailableReason ? `${slot.time} – ${slot.unavailableReason}` : slot.time.toString();
  }

  protected pick(slot: TimeSlot): void {
    if (slot.isAvailable && !this.disabled()) this.timeSelected.emit(slot.time);
  }
}
