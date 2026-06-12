import { Component } from '@angular/core';
import { Paymentservice } from '../../services/paymentservice';
import { CommonModule } from '@angular/common';

declare var Razorpay: any;

@Component({
  selector: 'app-payment',
  imports: [CommonModule],
  templateUrl: './payment.html',
  styleUrl: './payment.css',
})
export class Payment {

  pendingData: any;

  constructor(private paymentService: Paymentservice) {
    this.getPendingPay();
  }

  getPendingPay() {
    this.paymentService.getPendingPayments()
      .subscribe({
        next: (res: any) => {
          this.pendingData = res;
          console.log(res);
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  openRazorpay() {

    const amount = this.pendingData.totalPendingAmount;

    const options = {
      key: 'rzp_test_xxxxxxxxx',

      amount: amount * 100,

      currency: 'INR',

      name: 'Insurance Portal',

      description: 'Premium Payment',

      handler: (response: any) => {

        const paymentDto = {

          policyId: this.pendingData.schedules[0].policyId,

          paymentMode: 'Razorpay',

          transactionNumber: response.razorpay_payment_id

        };

        this.paymentService.pay(paymentDto)
          .subscribe({
            next: (res) => {
              alert('Payment Successful');
              console.log(res);

              // Refresh pending payments
              this.getPendingPay();
            },
            error: (err) => {
              console.log(err);
              alert('Payment Failed');
            }
          });

      }
    };

    const razorpay = new Razorpay(options);
    razorpay.open();
  }
}