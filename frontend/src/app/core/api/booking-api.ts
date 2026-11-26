import { Observable } from 'rxjs';
import { BookedAppointment, BookingRequest, BookingResult, SpecialDay } from '../models';

/**
 * Contract of the booking backend. Components and stores depend on this abstract
 * class only; the concrete implementation (HTTP or mock) is chosen in `provideBookingApi()`.
 */
export abstract class BookingApi {
  /** API #1: already existing (occupied) appointments in the given range. */
  abstract getAppointments(from: Date, to: Date): Observable<BookedAppointment[]>;

  /** API #2: special dates when there is no working. */
  abstract getSpecialDays(): Observable<SpecialDay[]>;

  abstract createBooking(request: BookingRequest): Observable<BookingResult>;
}
