import { Injectable } from '@angular/core';
import { BookedAppointment, BookingResult, SpecialDay } from '../models';

/**
 * Converts raw backend responses into the frontend models.
 * The backend format is not decided yet: adapt only this class when it is.
 */
@Injectable({ providedIn: 'root' })
export class BookingResponseMapper {
  toBookedAppointments(raw: unknown): BookedAppointment[] {
    return this.asList(raw).map((item: { id?: unknown; date?: unknown }) => ({
      id: String(item.id),
      date: new Date(String(item.date)).toISOString(),
    }));
  }

  toSpecialDays(raw: unknown): SpecialDay[] {
    return this.asList(raw).map((item: { date?: unknown; reason?: unknown }) => ({
      date: String(item.date).slice(0, 10),
      reason: item.reason ? String(item.reason) : 'Nincs rendelés',
    }));
  }

  toBookingResult(_raw: unknown): BookingResult {
    return { success: true, message: 'Sikeres foglalás.' };
  }

  private asList(raw: unknown): Record<string, unknown>[] {
    return Array.isArray(raw) ? raw : [];
  }
}
