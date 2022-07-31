import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { WorkOrderListComponent } from './work-order-list/work-order-list.component';




const routes: Routes = [

  {
    path:'',
    component:WorkOrderListComponent
  },
  {
    path:'order-details',
    component:OrderDetailsComponent
  },
  { path: '', pathMatch: 'full', redirectTo: 'main/workorders' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkOrderRoutingModule { }
