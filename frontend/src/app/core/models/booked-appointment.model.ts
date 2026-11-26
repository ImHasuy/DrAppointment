/** An appointment that is already taken. */
export interface BookedAppointment {
  id: string;
  /** Start of the occupied slot, ISO 8601 date-time (e.g. `2026-12-01T09:20:00.000Z`). */
  date: string;
}
