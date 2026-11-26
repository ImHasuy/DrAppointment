import { Dialog } from '@angular/cdk/dialog';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { BookingSummary } from '../../../core/models';
import { BookingStore } from '../booking.store';
import { Calendar } from '../components/calendar/calendar';
import { CommentField } from '../components/comment-field/comment-field';
import { ConfirmDialog } from '../components/confirm-dialog/confirm-dialog';
import { TimeSlotPicker } from '../components/time-slot-picker/time-slot-picker';

/** Composes the booking steps; all state lives in `BookingStore`. */
@Component({
  selector: 'app-booking-page',
  imports: [RouterLink, Calendar, TimeSlotPicker, CommentField],
  providers: [BookingStore],
  templateUrl: './booking-page.html',
})
export class BookingPage {
  protected readonly store = inject(BookingStore);
  protected readonly commentMaxLength = BookingStore.COMMENT_MAX_LENGTH;

  private readonly dialog = inject(Dialog);
  private readonly destroyRef = inject(DestroyRef);

  protected openConfirm(): void {
    const summary = this.store.summary();
    if (!summary) return;

    const ref = this.dialog.open<boolean, BookingSummary>(ConfirmDialog, {
      data: summary,
      ariaLabelledBy: 'confirm-dialog-title',
      width: 'min(32rem, calc(100vw - 2rem))',
    });

    // If the user cancels, refresh availability in case something changed meanwhile.
    ref.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.store.reload());
  }
}
