import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Paymentservice {
  
  url = `https://localhost:7113/api/v1/Payment`;

    constructor(private http: HttpClient) {

    }

    getPendingPayments() {
    return this.http.get(`${this.url}/GetPendingPayment`);
  }

  pay(data: any) {
    return this.http.post(`${this.url}/Pay`, data);
  }
}
