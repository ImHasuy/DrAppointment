import { InjectionToken } from '@angular/core';
import { WorkingSchedule } from './working-schedule';

/** The practice's opening hours; override this provider to change them app-wide. */
export const WORKING_SCHEDULE = new InjectionToken<WorkingSchedule>('WORKING_SCHEDULE', {
  providedIn: 'root',
  factory: () => WorkingSchedule.createDefault(),
});
