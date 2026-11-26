/** Payload sent to the backend when booking. */
export interface BookingRequest {
  /** Start of the chosen slot, ISO 8601 date-time. */
  date: string;
  comment?: string;
}
