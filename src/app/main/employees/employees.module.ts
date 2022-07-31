import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EmployessRoutingModule } from './employees-routing.module';

import { MainModule } from '../main.module';
import { EmployeesListComponent } from './employees-list/employees-list.component';
import { AddEmployeesComponent } from './add-employees/add-employees.component';


@NgModule({
    declarations: [
        EmployeesListComponent,
        AddEmployeesComponent,
    ],
    imports: [
        CommonModule,
        FormsModule,
        EmployessRoutingModule,
        MainModule,
    ],

    providers: [],
})
export class EmployeesModule { }
