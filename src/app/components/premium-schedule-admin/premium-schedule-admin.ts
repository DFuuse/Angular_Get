import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Premiumscheduleservice } from '../../services/premiumscheduleservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-premium-schedule-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './premium-schedule-admin.html',
  styleUrl: './premium-schedule-admin.css',
})
export class PremiumScheduleAdmin implements OnInit {

  customers: any[] = [];
  selectedSchedules: any[] = [];

  constructor(
    private premiumScheduleService: Premiumscheduleservice,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }
  

viewSchedules(customerId: number) {
  this.router.navigate([
    '/admin-dashboard',
    'premiumforcustomer',
    customerId
  ]);
}

  loadCustomers() {
    this.premiumScheduleService.getCustomers().subscribe({
      next: (res: any) => {
        console.log(res);

        if (res.success) {
          this.customers = res.data;
        }
      },
      error: (err: any) => console.error(err)
    });
  }
}