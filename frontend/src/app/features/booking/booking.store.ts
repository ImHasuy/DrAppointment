import { Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, forkJoin, of, switchMap, tap } from 'rxjs';
import { BookingApi } from '../../core/api/booking-api';
import { Availability } from '../../core/domain/availability';
import { TimeOfDay } from '../../core/domain/time-of-day';
import { WORKING_SCHEDULE } from '../../core/domain/working-schedule.token';
import { BookedAppointment, BookingSummary, SpecialDay } from '../../core/models';
import { DateUtils } from '../../core/utils/date-utils';

/**
 * State of the booking page: chosen month/day/time/comment and the loaded availability.
 * Provided per page (`providers: [BookingStore]`), so it resets on every visit.
 */
@Injectable()
export class BookingStore {
  static readonly COMMENT_MAX_LENGTH = 1000;

  private readonly api = inject(BookingApi);
  private readonly schedule = inject(WORKING_SCHEDULE);

  private readonly _month = signal(DateUtils.startOfMonth(new Date()));
  private readonly _selectedDate = signal<Date | null>(null);
  private readonly _selectedTime = signal<TimeOfDay | null>(null);
  private readonly _comment = signal('');
  private readonly _loading = signal(true);
  private readonly _loadError = signal(false);
  private readonly reloadTrigger = signal(0);
  private readonly appointments = signal<BookedAppointment[]>([]);
  private readonly specialDays = signal<SpecialDay[]>([]);

  readonly month = this._month.asReadonly();
  readonly selectedDate = this._selectedDate.asReadonly();
  readonly selectedTime = this._selectedTime.asReadonly();
  readonly comment = this._comment.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly loadError = this._loadError.asReadonly();

  readonly availability = computed(
    () => new Availability(this.schedule, this.appointments(), this.specialDays()),
  );

  readonly summary = computed<BookingSummary | null>(() => {
    const date = this._selectedDate();
    const time = this._selectedTime();
    return date && time ? { startsAt: time.onDate(date), comment: this._comment().trim() } : null;
  });

  constructor() {
    toObservable(computed(() => ({ month: this._month(), reload: this.reloadTrigger() })))
      .pipe(
        tap(() => {
          this._loading.set(true);
          this._loadError.set(false);
        }),
        switchMap(({ month }) =>
          forkJoin({
            appointments: this.api.getAppointments(month, DateUtils.endOfMonth(month)),
            specialDays: this.api.getSpecialDays(),
          }).pipe(
            catchError(() => {
              this._loadError.set(true);
              return of({ appointments: [], specialDays: [] });
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ appointments, specialDays }) => {
        this.appointments.set(appointments);
        this.specialDays.set(specialDays);
        this._loading.set(false);
        this.dropUnavailableSelection();
      });
  }

  changeMonth(month: Date): void {
    this._month.set(DateUtils.startOfMonth(month));
  }

  selectDate(date: Date): void {
    if (this.availability().dayStatus(date) !== 'available') return;
    this._selectedDate.set(date);
    this._selectedTime.set(null);
  }

  selectTime(time: TimeOfDay): void {
    const date = this._selectedDate();
    if (date && this.availability().slot(date, time).isAvailable) this._selectedTime.set(time);
  }

  setComment(value: string): void {
    this._comment.set(value.slice(0, BookingStore.COMMENT_MAX_LENGTH));
  }

  reload(): void {
    this.reloadTrigger.update((n) => n + 1);
  }

  /** Clears the chosen time if it got occupied meanwhile. */
  private dropUnavailableSelection(): void {
    const date = this._selectedDate();
    const time = this._selectedTime();
    if (date && time && !this.availability().slot(date, time).isAvailable) this._selectedTime.set(null);
  }
}
