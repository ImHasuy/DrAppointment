/** Hungarian date formatting via `Intl` (no Angular locale registration needed). */
export class HungarianDateFormat {
  private static readonly longFormat = new Intl.DateTimeFormat('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  private static readonly monthFormat = new Intl.DateTimeFormat('hu-HU', {
    year: 'numeric',
    month: 'long',
  });

  private constructor() {}

  /** e.g. `2026. november 16., hétfő` */
  static long(date: Date): string {
    return HungarianDateFormat.longFormat.format(date);
  }

  /** e.g. `2026. november` */
  static month(date: Date): string {
    return HungarianDateFormat.monthFormat.format(date);
  }
}
