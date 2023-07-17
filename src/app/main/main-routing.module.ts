import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BannerComponent } from './banner/banner.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EmployeesComponent } from './employees/employees.component';
import { HeaderComponent } from './header/header.component';
import { HelpComponent } from './help/help.component';
import { InboxComponent } from './inbox/inbox.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { ServicesComponent } from './services/services.component';
import { SettingComponent } from './setting/setting.component';
import { TransactionComponent } from './transaction/transaction.component';
import { UsersComponent } from './users/users.component';
import { WorkOrderComponent } from './work-order/work-order.component';
import { FaqComponent } from './faq/faq.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'workorders',
    component: WorkOrderComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./work-order/work-order.module').then(
            (m) => m.WorkOrderModule
          ),
      },
    ],
  },
  {
    path: 'inbox',
    component: InboxComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./inbox/inbox.module').then((m) => m.InboxModule),
      },
    ],
  },
  {
    path: 'services',
    component: ServicesComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./services/services.module').then((m) => m.ServicesModule),
      },
    ],
  },
  {
    path: 'help',
    component: HelpComponent,
  },
  {
    path: 'settings',
    component: SettingComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./setting/setting.module').then((m) => m.SettingModule),
      },
    ],
  },
  {
    path: 'users',
    component: UsersComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./users/users.module').then((m) => m.UsersModule),
      },
    ],
  },
  {
    path: 'employees',
    component: EmployeesComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./employees/employees.module').then((m) => m.EmployeesModule),
      },
    ],
  },

  {
    path: 'transaction',
    component: TransactionComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./transaction/transaction.module').then(
            (m) => m.TransactionModule
          ),
      },
    ],
  },
  {
    path: 'banner',
    component: BannerComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./banner/banner.module').then((m) => m.BannerModule),
      },
    ],
  },
  {
    path: 'faq',
    component: FaqComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./faq/faq.module').then((m) => m.FaqModule),
      },
    ],
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
