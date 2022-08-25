import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddBannerComponent } from './add-banner/add-banner.component';
import { BannerDetailsComponent } from './banner-details/banner-details.component';
import { BannerListComponent } from './banner-list/banner-list.component';





const routes: Routes = [

    {
        path: '',
        component: BannerListComponent

    },
    {
        path: 'banner-update',
        component: BannerDetailsComponent

    },
    {
        path: 'add-banner',
        component: AddBannerComponent

    },

    { path: '', pathMatch: 'full', redirectTo: 'main/banner' },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BannerRoutingModule { }
