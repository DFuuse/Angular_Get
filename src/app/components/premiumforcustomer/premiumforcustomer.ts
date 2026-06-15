import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Premiumscheduleservice } from '../../services/premiumscheduleservice';

@Component({
  selector: 'app-premiumforcustomer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './premiumforcustomer.html',
  styleUrl: './premiumforcustomer.css',
})
export class Premiumforcustomer implements OnInit {

  schedules: any[] = [];

  customerId!: number;

  currentPage = 1;
  pageSize = 5;
  totalPages = 0;

  constructor(
    private route: ActivatedRoute,
    private premiumScheduleService: Premiumscheduleservice
  ) {}

  ngOnInit(): void {

    this.customerId = Number(
      this.route.snapshot.paramMap.get('customerId')
    );

    this.loadSchedules();
  }

  loadSchedules() {

    this.premiumScheduleService
      .getSchedulesByCustomer(
        this.customerId,
        this.currentPage,
        this.pageSize
      )
      .subscribe({
        next: (res: any) => {

          console.log(res);

          this.schedules = res.data;
          this.totalPages = res.totalPages;

        },
        error: (err) => {
          console.error(err);
        }
      });
  }

  previousPage() {

    if (this.currentPage > 1) {

      this.currentPage--;

      this.loadSchedules();
    }
  }

  nextPage() {

    if (this.currentPage < this.totalPages) {

      this.currentPage++;

      this.loadSchedules();
    }
  }
}