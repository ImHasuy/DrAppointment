import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WORKING_SCHEDULE } from '../../../core/domain/working-schedule.token';

interface WeekdayHours {
  name: string;
  hours: string[];
  isToday: boolean;
}

@Component({
  selector: 'app-welcome-page',
  imports: [RouterLink],
  templateUrl: './welcome-page.html',
  styleUrl: './welcome-page.css',
})
export class WelcomePage {
  private static readonly WEEKDAY_NAMES = ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat', 'Vasárnap'];

  private readonly schedule = inject(WORKING_SCHEDULE);

  protected readonly slotMinutes = this.schedule.slotMinutes;

  /** Opening hours of the week (Monday first), derived from the working schedule. */
  protected readonly week: WeekdayHours[] = WelcomePage.WEEKDAY_NAMES.map((name, i) => {
    const jsDay = (i + 1) % 7; // Date.getDay(): 0 = Sunday
    const sample = new Date(2024, 0, 1 + i); // 2024-01-01 is a Monday
    return {
      name,
      hours: this.schedule.isWorkingWeekday(sample) ? this.schedule.periods.map((p) => p.range) : [],
      isToday: new Date().getDay() === jsDay,
    };
  });

  protected readonly highlights = [
    {
      title: 'Rendelési idő',
      text: 'Hétfőtől péntekig 08:00–12:00 és 13:00–15:00 között.',
    },
    {
      title: 'Gyors online foglalás',
      text: 'Válasszon napot és szabad időpontot néhány kattintással.',
    },
    {
      title: 'Írjon megjegyzést a foglaláshoz',
      text: 'Foglaláskor röviden leírhatja panaszát vagy kérését.',
    },
  ];
}
