import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';

import { MainModule } from '../main.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { SettingMainComponent } from './setting-main/setting-main.component';

import { RouterModule } from '@angular/router';
import { SettingRoutingModule } from './setting-routing.module';



@NgModule({
    declarations: [


        SettingMainComponent,
        
    ],
    imports: [
        CommonModule,
        FormsModule,
        MatSlideToggleModule,
        NgxPaginationModule,
        RouterModule,
        SettingRoutingModule,
        MainModule,
    ],

    providers: [],
})
export class SettingModule { }
