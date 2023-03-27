import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ServicesRoutingModule } from './service-routing.module';

import { MainModule } from '../main.module';
import { ServicesListComponent } from './services-list/services-list.component';
import { AddServicesComponent } from './add-services/add-services.component';
import { ServicesDetailsComponent } from './services-details/services-details.component';
import { ServicesEditDetailsComponent } from './services-edit-details/services-edit-details.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { DeleteServiceComponent } from './delete-service/delete-service.component';

@NgModule({
    declarations: [
    ServicesListComponent,
    AddServicesComponent,
    ServicesDetailsComponent,
    ServicesEditDetailsComponent,
    DeleteServiceComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        ServicesRoutingModule,
        NgxPaginationModule,
        MainModule,
    ],

    providers: [],
})
export class ServicesModule { }
