import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FaqRoutingModule } from './faq-routing.module';
import { FaqComponent } from './faq.component';
import { ListFaqComponent } from './list-faq/list-faq.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DeleteFaqComponent } from './delete-faq/delete-faq.component';
import { AddEditFaqComponent } from './add-edit-faq/add-edit-faq.component';

@NgModule({
  declarations: [
    FaqComponent,
    ListFaqComponent,
    DeleteFaqComponent,
    AddEditFaqComponent,
  ],
  imports: [
    CommonModule,
    FaqRoutingModule,
    NgxPaginationModule,
    MatProgressSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class FaqModule {}
