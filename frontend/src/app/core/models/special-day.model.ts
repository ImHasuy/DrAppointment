/** A day when there is no working (holiday, training, etc.). */
export interface SpecialDay {
  /** Local calendar date, `YYYY-MM-DD`. */
  date: string;
  /** Human readable reason, shown to the user (Hungarian). */
  reason: string;
}
