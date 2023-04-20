import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { SettingPasswordComponent } from '../setting-password/setting-password.component';
import { SettingProfileComponent } from '../setting-profile/setting-profile.component';
import { SettingTeamComponent } from '../setting-team/setting-team.component';
import { RouterModule } from '@angular/router';
import { SettingMainRoutingModule } from './setting-main-routing.module';
import { SettingNotificationComponent } from '../setting-notification/setting-notification.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';



@NgModule({
    declarations: [
        SettingPasswordComponent,
        SettingProfileComponent,
        SettingTeamComponent,
        SettingNotificationComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        MatSlideToggleModule,
        NgxPaginationModule,
        RouterModule,
        ReactiveFormsModule,
        SettingMainRoutingModule,
        MatProgressSpinnerModule
    ],

    providers: [],
})
export class SettingMainModule { }
