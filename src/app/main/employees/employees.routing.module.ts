import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddEmployeesComponent } from './add-employees/add-employees.component';
import { EmployeesListComponent } from './employees-list/employees-list.component';





const routes: Routes = [

  {
    path:'',
    component:EmployeesListComponent
  },
  {
    path:'add-employees',
    component:AddEmployeesComponent
  },
  { path: '', pathMatch: 'full', redirectTo: 'main/employees' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployessRoutingModule { }
