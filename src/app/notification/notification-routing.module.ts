import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeNotificationComponent } from './employee-notification/employee-notification.component';
import { NotificationComponent } from './notification.component';
import { UserNotificationComponent } from './user-notification/user-notification.component';

const routes: Routes = [
  {
    path: 'employees',
    component: EmployeeNotificationComponent,
  },
  {
    path: 'users',
    component: UserNotificationComponent,
  },
  // {
  //   path: 'others',
  //   component: ,
  // },
  { path: '', pathMatch: 'full', redirectTo: 'notification/employees' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NotificationRoutingModule {}
