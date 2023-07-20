import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { WorkOrderRoutingModule } from './work-order-routing.module';
import { WorkOrderListComponent } from './work-order-list/work-order-list.component';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { MainModule } from '../main.module';
import { AssignTaskComponent } from './assign-task/assign-task.component';
import { ResponseConfirmationComponent } from './response-confirmation/response-confirmation.component';
import { ResponseUploadFileComponent } from './response-upload-file/response-upload-file.component';
import { ApprovalConfirmationComponent } from './approval-confirmation/approval-confirmation.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { ChatSocketioService } from './chatSocketio.service';
import { PastServicesDetailsComponent } from './past-services-details/past-services-details.component';
import { SelectWithdrawalAmountComponent } from './select-withdrawal-amount/select-withdrawal-amount.component';

@NgModule({
  declarations: [
    WorkOrderListComponent,
    OrderDetailsComponent,
    AssignTaskComponent,
    ResponseConfirmationComponent,
    ResponseUploadFileComponent,
    ApprovalConfirmationComponent,
    PastServicesDetailsComponent,
    SelectWithdrawalAmountComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    WorkOrderRoutingModule,
    MainModule,
    MatDialogModule,
    NgxPaginationModule,
  ],

  providers: [ChatSocketioService],
})
export class WorkOrderModule {}
