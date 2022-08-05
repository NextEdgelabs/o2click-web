import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddServicesComponent } from './add-services/add-services.component';
import { ServicesDetailsComponent } from './services-details/services-details.component';
import { ServicesEditDetailsComponent } from './services-edit-details/services-edit-details.component';
import { ServicesListComponent } from './services-list/services-list.component';






const routes: Routes = [

  {
    path:'',
    component:ServicesListComponent
  },
  {
    path:'add-services',
    component:AddServicesComponent
  },
  {
    path:'services-details',
    component:ServicesDetailsComponent
  },
  {
    path:'edit-services',
    component:ServicesEditDetailsComponent
  },
     { path: '', pathMatch: 'full', redirectTo: 'main/services' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ServicesRoutingModule { }
