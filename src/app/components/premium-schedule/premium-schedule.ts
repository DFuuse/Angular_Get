import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Premiumscheduleservice } from '../../services/premiumscheduleservice';

@Component({
  selector: 'app-premium-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './premium-schedule.html',
  styleUrl: './premium-schedule.css',
})
export class PremiumSchedule implements OnInit {

  schedules: any[] = [];
  pendingSchedules: any[] = [];
  upcomingSchedules: any[] = [];

  activeTab: string = 'all';

  constructor(
    private premiumScheduleService: Premiumscheduleservice
  ) {}

  ngOnInit(): void {

    this.loadSchedules();

    this.loadPendingSchedules();

    this.loadUpcomingSchedules();

  }

  showAll(): void {
    this.activeTab = 'all';
  }

  showPending(): void {
    this.activeTab = 'pending';
  }

  showUpcoming(): void {
    this.activeTab = 'upcoming';
  }

  loadSchedules(): void {

    this.premiumScheduleService
      .getPremiumSchedules()
      .subscribe({

        next: (res: any[]) => {

          this.schedules = res;

          console.log('Premium Schedules', res);

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  loadPendingSchedules(): void {

    this.premiumScheduleService
      .getPendingSchedules()
      .subscribe({

        next: (res: any) => {

          this.pendingSchedules = res.schedules ?? res;

          console.log('Pending Schedules', res);

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  loadUpcomingSchedules(): void {

    this.premiumScheduleService
      .getUpcomingSchedules()
      .subscribe({

        next: (res: any) => {

          this.upcomingSchedules = res.schedules ?? res;

          console.log('Upcoming Schedules', res);

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

}