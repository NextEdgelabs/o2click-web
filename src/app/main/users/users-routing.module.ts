import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
import { UsersDetailsComponent } from './users-details/users-details.component';





const routes: Routes = [

  {
    path:'',
    component: UsersListComponent
  },
  {
    path:'users-details',
    component: UsersDetailsComponent
  },
     { path: '', pathMatch: 'full', redirectTo: 'main/users' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
