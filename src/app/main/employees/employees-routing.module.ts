import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddEmployeesComponent } from './add-employees/add-employees.component';
import { EditEmployeeDetailsComponent } from './edit-employee-details/edit-employee-details.component';
import { EmployeesDetailsComponent } from './employees-details/employees-details.component';
import { EmployeesListComponent } from './employees-list/employees-list.component';
import { ListIndividualReportComponent } from '../report-individual/list-individual-report/list-individual-report.component';





const routes: Routes = [

  {
    path:'',
    component:EmployeesListComponent
  },
  {
    path:'add-employees',
    component:AddEmployeesComponent
  },
  {
    path:'employees-details',
    component:EmployeesDetailsComponent
  },
  {
    path:'edit-employees-details',
    component:EditEmployeeDetailsComponent
  },
  {
    path:'report',
    component:ListIndividualReportComponent
  },
  // { path: '', pathMatch: 'full', redirectTo: 'main/employees' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployessRoutingModule { }
