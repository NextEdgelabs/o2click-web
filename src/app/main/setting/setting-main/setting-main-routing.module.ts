import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigurationComponent } from '../configuration/configuration.component';
import { SettingNotificationComponent } from '../setting-notification/setting-notification.component';
import { SettingPasswordComponent } from '../setting-password/setting-password.component';
import { SettingProfileComponent } from '../setting-profile/setting-profile.component';
import { SettingTeamComponent } from '../setting-team/setting-team.component';







const routes: Routes = [


  {
    path:'setting-profile',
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
    path:'setting-notification',
    component: SettingNotificationComponent,
  },
  {
    path:'setting-Configuration',
    component: ConfigurationComponent,
  },
  { path: '', pathMatch: 'full', redirectTo: 'main/settings/setting-profile' },
  
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingMainRoutingModule { }
