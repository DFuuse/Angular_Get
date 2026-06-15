import { Routes } from '@angular/router';

import { Login } from './components/login/login';

import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { AgentDashboard } from './components/agent-dashboard/agent-dashboard';
import { CustomerDashboard } from './components/customer-dashboard/customer-dashboard';

import { AuthGuard } from './guards/auth-guard';
import { RoleGuard } from './guards/role-guard';
import { Payment } from './components/payment/payment';
import { PremiumSchedule } from './components/premium-schedule/premium-schedule';
import { PaymentAdmin } from './components/payment-admin/payment-admin';
import { PremiumScheduleAdmin } from './components/premium-schedule-admin/premium-schedule-admin';
import { Premiumforcustomer } from './components/premiumforcustomer/premiumforcustomer';

export const routes: Routes = [

{
path: '',
component: Login
},

{
path: 'admin-dashboard',
component: AdminDashboardComponent,
canActivate: [AuthGuard, RoleGuard],
data: {
roles: ['Admin']
},
children: [
    {path: 'payment',component: PaymentAdmin},
    {path: 'premium-schedule',component: PremiumScheduleAdmin},
    {path: 'premiumforcustomer/:customerId', component: Premiumforcustomer}
  ]
},

{
path: 'agent-dashboard',
component: AgentDashboard,
canActivate: [AuthGuard, RoleGuard],
data: {
roles: ['Agent']
},

},

{
  path: 'customer-dashboard',
  component: CustomerDashboard,
  canActivate: [AuthGuard, RoleGuard],

  data: {
    roles: ['Customer']
  },

  children: [
    {path: 'payment',component: Payment},
    {path: 'premium-schedule',component: PremiumSchedule}
  ]
}
];