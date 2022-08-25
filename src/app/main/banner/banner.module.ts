import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MdbCarouselModule } from 'mdb-angular-ui-kit/carousel';
import { MainModule } from '../main.module';
import { BannerRoutingModule } from './banner-routing.module';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { BannerListComponent } from './banner-list/banner-list.component';
import { BannerDetailsComponent } from './banner-details/banner-details.component';
import { AddBannerComponent } from './add-banner/add-banner.component';

@NgModule({
    declarations: [
            BannerListComponent,
            BannerDetailsComponent,
            AddBannerComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        BannerRoutingModule,
        MainModule,
        MdbCarouselModule,
        NgMultiSelectDropDownModule
    ],

    providers: [],
})
export class BannerModule { }
