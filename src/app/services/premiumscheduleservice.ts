import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Premiumscheduleservice {

  private premiumScheduleUrl =
    'https://localhost:7113/api/v1/PremiumSchedule';

  private customerUrl =
    'https://localhost:7113/api/v1/Customer';

  constructor(private http: HttpClient) {}

  getPremiumSchedules() {
    return this.http.get<any[]>(this.premiumScheduleUrl);
  }

  getPendingSchedules() {
    return this.http.get(
      `${this.premiumScheduleUrl}/GetPendingSchedules`
    );
  }

  getUpcomingSchedules() {
    return this.http.get(
      `${this.premiumScheduleUrl}/GetUpComingSchedules`
    );
  }

  getCustomers() {
    return this.http.get<any>(
      this.customerUrl
    );
  }

 getSchedulesByCustomer(
  customerId: number,
  pageNumber: number,
  pageSize: number
) {
  return this.http.get(
    `${this.premiumScheduleUrl}/customer/${customerId}?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
}
}