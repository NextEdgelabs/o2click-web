import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SettingMainComponent } from './setting-main/setting-main.component';
import { SettingPasswordComponent } from './setting-password/setting-password.component';
import { SettingProfileComponent } from './setting-profile/setting-profile.component';
import { SettingTeamComponent } from './setting-team/setting-team.component';






const routes: Routes = [

  {
    path:'',
    component: SettingMainComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./setting-main/setting-main.module').then(m => m.SettingMainModule)
      },
    ],
  },
  
  { path: 'setting-profile', pathMatch: 'full', redirectTo: 'main/settings/setting-profile' },
     
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingRoutingModule { }
