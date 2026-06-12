import { Routes } from '@angular/router';

import { Login } from './components/login/login';

import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { AgentDashboard } from './components/agent-dashboard/agent-dashboard';
import { CustomerDashboard } from './components/customer-dashboard/customer-dashboard';

import { AuthGuard } from './guards/auth-guard';
import { RoleGuard } from './guards/role-guard';
import { Payment } from './components/payment/payment';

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
}
},

{
path: 'agent-dashboard',
component: AgentDashboard,
canActivate: [AuthGuard, RoleGuard],
data: {
roles: ['Agent']
}
},

{
  path: 'customer-dashboard',
  component: CustomerDashboard,
  canActivate: [AuthGuard, RoleGuard],

  data: {
    roles: ['Customer']
  },

  children: [
    {path: 'payment',component: Payment}
  ]
}
];