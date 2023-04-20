import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { MainModule } from '../main.module';

import { UsersListComponent } from './users-list/users-list.component';
import { UsersRoutingModule } from './users-routing.module';
import { NgxPaginationModule } from 'ngx-pagination';

import { UsersDetailsComponent } from './users-details/users-details.component';
import { ViewDocumentsComponent } from './view-documents/view-documents.component';


@NgModule({
    declarations: [
        UsersListComponent,
        UsersDetailsComponent,
        ViewDocumentsComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        NgxPaginationModule ,
        UsersRoutingModule,
        MainModule,
    ],

    providers: [],
})
export class UsersModule { }
