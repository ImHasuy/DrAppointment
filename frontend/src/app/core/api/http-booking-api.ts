import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { BookedAppointment, BookingRequest, BookingResult, SpecialDay } from '../models';
import { BookingApi } from './booking-api';
import { BookingResponseMapper } from './booking-response.mapper';

/** Talks to the real NestJS backend. */
@Injectable()
export class HttpBookingApi extends BookingApi {
  private readonly http = inject(HttpClient);
  private readonly mapper = inject(BookingResponseMapper);

  getAppointments(from: Date, to: Date): Observable<BookedAppointment[]> {
    const params = new HttpParams().set('from', from.toISOString()).set('to', to.toISOString());
    return this.http
      .get<unknown>(`${API_BASE_URL}/appointments`, { params })
      .pipe(map((raw) => this.mapper.toBookedAppointments(raw)));
  }

  getSpecialDays(): Observable<SpecialDay[]> {
    return this.http
      .get<unknown>(`${API_BASE_URL}/special-days`)
      .pipe(map((raw) => this.mapper.toSpecialDays(raw)));
  }

  createBooking(request: BookingRequest): Observable<BookingResult> {
    return this.http
      .post<unknown>(`${API_BASE_URL}/appointments`, request)
      .pipe(map((raw) => this.mapper.toBookingResult(raw)));
  }
}
