import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InboxRoutingModule } from './inbox-routing.module';

import { MainModule } from '../main.module';
import {MatFormFieldModule} from '@angular/material/form-field';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { InboxMainComponent } from './inbox-main/inbox-main.component';
import { DropdownComponent } from '../1component/dropdown/dropdown.component';
import { MediaDialogComponent } from './media-dialog/media-dialog.component';
import { EditMessageDialogComponent } from './edit-message-dialog/edit-message-dialog.component';
import { AudioRecorderComponent } from './audio-recorder/audio-recorder.component';
import { InboxService } from './inbox.service';

@NgModule({
    declarations: [

    InboxMainComponent,
      MediaDialogComponent,
      EditMessageDialogComponent,
      AudioRecorderComponent
  ],
    imports: [
        CommonModule,
        FormsModule,
        InboxRoutingModule,
        MainModule,
        MatFormFieldModule,
        NgMultiSelectDropDownModule,
    ],

    providers: [InboxService],
})
export class InboxModule { }
