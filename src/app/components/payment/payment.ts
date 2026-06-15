import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Paymentservice } from '../../services/paymentservice';

declare var Razorpay: any;

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment implements OnInit {

  pendingData: any;
  onboardingData: any;
   transactions: any[] = [];

  constructor(
    private paymentService: Paymentservice
  ) { }

 

ngOnInit(): void {
  this.loadPendingPayments();
  this.loadOnboardingDetails();
  this.loadTransactions();
}

loadTransactions() {
  this.paymentService.getTransactions().subscribe({
    next: (res) => {
      this.transactions = res;
      console.log('Transactions', res);
    },
    error: (err) => console.error(err)
  });
}

  

  loadPendingPayments(): void {

    this.paymentService.getPendingPayments()
      .subscribe({

        next: (res: any) => {

          this.pendingData = res;

          console.log('Pending Payments', res);

        },

        error: (err) => {

          console.error(err);

          alert('Unable to load pending payments.');

        }

      });

  }

  loadOnboardingDetails(): void {

    this.paymentService.getMyOnboardingDetails()
      .subscribe({

        next: (res: any) => {

          this.onboardingData = res.data;

          console.log(
            'Onboarding Details',
            this.onboardingData
          );

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  processPremiumPayment(): void {

    if (!this.pendingData?.totalPendingAmount) {

      alert('No pending amount found.');

      return;

    }

    const amount = this.pendingData.totalPendingAmount;

    const options = {

      key: 'rzp_test_Kl7588Yie2yJTV',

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

              console.log(res);

              alert('Premium Payment Successful');

              this.loadPendingPayments();

            },

            error: (err) => {

              console.error(err);

              alert(
                err.error?.message ??
                'Premium payment failed.'
              );

            }

          });

      }

    };

    const razorpay = new Razorpay(options);

    razorpay.open();

  }

  processOnboardingPayment(): void {

    if (!this.onboardingData) {

      alert('Onboarding details not available.');

      return;

    }

    const quoteId = this.onboardingData.quoteId;
    const amount = this.onboardingData.amount;

    console.log('QuoteId:', quoteId);
    console.log('Amount:', amount);

    const options = {

      key: 'rzp_test_Kl7588Yie2yJTV',

      amount: amount * 100,

      currency: 'INR',

      name: 'Insurance Portal',

      description: 'Policy Activation Payment',

      handler: (response: any) => {

        const paymentDto = {

          paymentMode: 'Razorpay',

          transactionNumber: response.razorpay_payment_id

        };

        this.paymentService
          .performOnboardingPayment(
            quoteId,
            paymentDto
          )
          .subscribe({

            next: (res: any) => {

              console.log(res);

              alert(
                res.message ??
                'Onboarding payment successful.'
              );

            },

            error: (err) => {

              console.error(err);

              alert(
                err.error?.message ??
                'Onboarding payment failed.'
              );

            }

          });

      }

    };

    const razorpay = new Razorpay(options);

    razorpay.open();

  }

}