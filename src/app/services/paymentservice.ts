import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Paymentservice {

  url = 'https://localhost:7113/api/v1/Payment';

  constructor(private http: HttpClient) {}

  getPendingPayments() {
    return this.http.get(
      `${this.url}/GetPendingPayment`
    );
  }
  getTransactions() {
  return this.http.get<any[]>(`${this.url}/transactions`);
}
  getMyOnboardingDetails() {
    return this.http.get(
      `${this.url}/MyOnboardingDetails`
    );
  }

  pay(data: any) {
    return this.http.post(
      `${this.url}/Pay`,
      data
    );
  }

  performClaimPayment(settlementId: number) {
    return this.http.post(
      `${this.url}/claim-payment/${settlementId}`,
      {}
    );
  }

  performOnboardingPayment(
    quoteId: number,
    paymentDto: any
  ) {
    return this.http.post(
      `${this.url}/OnBoarding/${quoteId}`,
      paymentDto
    );
  }

}