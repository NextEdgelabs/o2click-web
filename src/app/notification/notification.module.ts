import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificationRoutingModule } from './notification-routing.module';
import { NotificationComponent } from './notification.component';
import { MainNotificationComponent } from './main-notification/main-notification.component';
import { EmployeeNotificationComponent } from './employee-notification/employee-notification.component';
import { UserNotificationComponent } from './user-notification/user-notification.component';


@NgModule({
  declarations: [
    NotificationComponent,
    MainNotificationComponent,
    EmployeeNotificationComponent,
    UserNotificationComponent
  ],
  imports: [
    CommonModule,
    NotificationRoutingModule
  ]
})
export class NotificationModule { }
