import { Provider } from '@angular/core';
import { USE_MOCK_API } from '../config/api.config';
import { BookingApi } from './booking-api';
import { HttpBookingApi } from './http-booking-api';
import { MockBookingApi } from './mock/mock-booking-api';

/** Binds `BookingApi` to the mock or the HTTP implementation. */
export function provideBookingApi(): Provider {
  return { provide: BookingApi, useClass: USE_MOCK_API ? MockBookingApi : HttpBookingApi };
}
