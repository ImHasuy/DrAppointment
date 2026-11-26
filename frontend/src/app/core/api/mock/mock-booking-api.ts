import { Injectable, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { WORKING_SCHEDULE } from '../../domain/working-schedule.token';
import { BookedAppointment, BookingRequest, BookingResult, SpecialDay } from '../../models';
import { BookingApi } from '../booking-api';
import { MockDataFactory } from './mock-data.factory';

/** In-memory backend with dummy data; a booked slot becomes occupied afterwards. */
@Injectable()
export class MockBookingApi extends BookingApi {
  /** Simulated network latency. */
  private static readonly LATENCY_MS = 400;

  private readonly factory = new MockDataFactory(inject(WORKING_SCHEDULE));
  private readonly appointments = this.factory.createAppointments();
  private readonly specialDays = this.factory.createSpecialDays();

  getAppointments(from: Date, to: Date): Observable<BookedAppointment[]> {
    const inRange = this.appointments.filter((a) => {
      const time = new Date(a.date).getTime();
      return time >= from.getTime() && time <= to.getTime();
    });
    return of(inRange).pipe(delay(MockBookingApi.LATENCY_MS));
  }

  getSpecialDays(): Observable<SpecialDay[]> {
    return of(this.specialDays).pipe(delay(MockBookingApi.LATENCY_MS));
  }

  createBooking(request: BookingRequest): Observable<BookingResult> {
    const requested = new Date(request.date).getTime();
    if (this.appointments.some((a) => new Date(a.date).getTime() === requested)) {
      return throwError(() => new Error('Ez az időpont már foglalt.')).pipe(delay(MockBookingApi.LATENCY_MS * 2));
    }
    this.appointments.push({ id: `mock-${Date.now()}`, date: request.date });
    return of({ success: true, message: 'Sikeres foglalás.' }).pipe(delay(MockBookingApi.LATENCY_MS * 2));
  }
}
