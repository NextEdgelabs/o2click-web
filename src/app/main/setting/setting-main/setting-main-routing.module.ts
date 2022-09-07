import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigurationComponent } from '../configuration/configuration.component';
import { SettingCashbackComponent } from '../setting-cashback/setting-cashback.component';
import { SettingNotificationComponent } from '../setting-notification/setting-notification.component';
import { SettingPasswordComponent } from '../setting-password/setting-password.component';
import { SettingProfileComponent } from '../setting-profile/setting-profile.component';
import { SettingTeamComponent } from '../setting-team/setting-team.component';







const routes: Routes = [


  {
    path:'',
    component: SettingProfileComponent,
  },
  // {
  //   path:'setting-password',
  //   component: SettingPasswordComponent,
  // },
  // {
  //   path:'setting-team',
  //   component: SettingTeamComponent,
  // },
  {
    path:'notification',
    component: SettingNotificationComponent,
  },
  {
    path:'Configuration',
    component: ConfigurationComponent,
  },
  {
    path:'cashback',
    component: SettingCashbackComponent,
  },
  { path: '', pathMatch: 'full', redirectTo: 'main/settings' },
  
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingMainRoutingModule { }
