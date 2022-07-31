import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ServicesRoutingModule } from './service-routing.module';

import { MainModule } from '../main.module';
import { ServicesListComponent } from './services-list/services-list.component';
import { AddServicesComponent } from './add-services/add-services.component';


@NgModule({
    declarations: [
    ServicesListComponent,
    AddServicesComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        ServicesRoutingModule,
        MainModule,
    ],

    providers: [],
})
export class ServicesModule { }
