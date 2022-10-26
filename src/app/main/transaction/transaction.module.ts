import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { MainModule } from '../main.module';
import { TransactionRoutingModule } from './transaction-routing.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { TransactionListComponent } from './transaction-list/transaction-list.component';
import { TransactionDetailsComponent } from './transaction-details/transaction-details.component';
import { WithdrawalListComponent } from './withdrawal-list/withdrawal-list.component';
import { WithdrawalDetailsComponent } from './withdrawal-details/withdrawal-details.component';
import { TransactionFilterComponent } from './transaction-filter/transaction-filter.component';
import { SelectDropDownModule } from 'ngx-select-dropdown'


@NgModule({
    declarations: [
    TransactionListComponent,
    TransactionDetailsComponent,
    WithdrawalListComponent,
    WithdrawalDetailsComponent,
    TransactionFilterComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        MainModule,
        NgxPaginationModule ,
        TransactionRoutingModule,
        MatFormFieldModule,
        NgMultiSelectDropDownModule,
        SelectDropDownModule
    ],

    providers: [],
})
export class TransactionModule { }
