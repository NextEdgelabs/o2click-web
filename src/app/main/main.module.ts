import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MainRoutingModule } from './main-routing.module'
import { MainComponent } from './main.component';
import { NgChartsModule } from 'ng2-charts';

import { HeaderComponent } from './header/header.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { WorkOrderComponent } from './work-order/work-order.component';
import { InboxComponent } from './inbox/inbox.component';
import { EmployeesComponent } from './employees/employees.component';
import { UsersComponent } from './users/users.component';
import { ServicesComponent } from './services/services.component';
import { SettingComponent } from './setting/setting.component';
import { HelpComponent } from './help/help.component';
import { MatTabsModule } from '@angular/material/tabs'; 

@NgModule({
    declarations: [
        MainComponent, HeaderComponent, DashboardComponent, WorkOrderComponent, InboxComponent, EmployeesComponent, UsersComponent, ServicesComponent, SettingComponent, HelpComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MainRoutingModule,
        NgChartsModule,
        MatTabsModule
    ],
    providers: [],
})
export class MainModule { }
