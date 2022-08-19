import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EmployessRoutingModule } from './employees-routing.module';

import { MainModule } from '../main.module';
import { EmployeesListComponent } from './employees-list/employees-list.component';
import { AddEmployeesComponent } from './add-employees/add-employees.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { EmployeesDetailsComponent } from './employees-details/employees-details.component';
import { EditEmployeeDetailsComponent } from './edit-employee-details/edit-employee-details.component';

@NgModule({
    declarations: [
        EmployeesListComponent,
        AddEmployeesComponent,
        EmployeesDetailsComponent,
        EditEmployeeDetailsComponent,
    ],
    imports: [
        CommonModule,
        FormsModule,
        EmployessRoutingModule,
        MainModule,
        MatFormFieldModule,
        NgMultiSelectDropDownModule
    ],

    providers: [],
})
export class EmployeesModule { }
