import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransactionListComponent } from './transaction-list/transaction-list.component';
import { TransactionDetailsComponent } from './transaction-details/transaction-details.component';





const routes: Routes = [

  {
    path:'',
    component: TransactionListComponent
  },
  {
    path:'transaction-details',
    component: TransactionDetailsComponent
  },
  { path: '', pathMatch: 'full', redirectTo: 'main/transaction' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionRoutingModule { }
