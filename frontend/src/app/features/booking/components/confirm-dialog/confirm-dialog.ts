import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BookingApi } from '../../../../core/api/booking-api';
import { TimeOfDay } from '../../../../core/domain/time-of-day';
import { BookingSummary } from '../../../../core/models';
import { Countdown } from '../../../../core/utils/countdown';
import { HungarianDateFormat } from '../../../../core/utils/hungarian-date-format';

type DialogState = 'confirm' | 'submitting' | 'success' | 'error';

/** Booking summary → confirm → result message → redirect to the welcome page. */
@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.html',
  host: { class: 'block rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 sm:p-8' },
})
export class ConfirmDialog {
  /** How long the result message stays before redirecting. */
  static readonly REDIRECT_SECONDS = 5;

  private readonly dialogRef = inject<DialogRef<boolean>>(DialogRef);
  private readonly api = inject(BookingApi);
  private readonly router = inject(Router);

  protected readonly summary = inject<BookingSummary>(DIALOG_DATA);
  protected readonly dateLabel = HungarianDateFormat.long(this.summary.startsAt);
  protected readonly timeLabel = TimeOfDay.fromDate(this.summary.startsAt).toString();

  protected readonly state = signal<DialogState>('confirm');
  protected readonly errorMessage = signal('');
  protected readonly countdown = new Countdown();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.countdown.stop());
  }

  protected cancel(): void {
    this.dialogRef.close(false);
  }

  protected confirm(): void {
    this.state.set('submitting');
    // Once submitted, the popup must stay until the result redirect.
    this.dialogRef.disableClose = true;

    this.api
      .createBooking({
        date: this.summary.startsAt.toISOString(),
        comment: this.summary.comment || undefined,
      })
      .subscribe({
        next: () => this.showResult('success'),
        error: (err: unknown) => {
          this.errorMessage.set(
            err instanceof Error && err.message ? err.message : 'Váratlan hiba történt a foglalás során.',
          );
          this.showResult('error');
        },
      });
  }

  protected goHome(): void {
    this.countdown.stop();
    this.dialogRef.close(this.state() === 'success');
    this.router.navigateByUrl('/');
  }

  private showResult(state: 'success' | 'error'): void {
    this.state.set(state);
    this.countdown.start(ConfirmDialog.REDIRECT_SECONDS, () => this.goHome());
  }
}
