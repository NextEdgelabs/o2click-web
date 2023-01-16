import { HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api'

@Component({
  selector: 'app-edit-message-dialog',
  templateUrl: './edit-message-dialog.component.html',
  styleUrls: ['./edit-message-dialog.component.scss']
})
export class EditMessageDialogComponent implements OnInit {
  editMessage: any;
  userDetail: any;
  isLoading: Boolean = false;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(public dialogRef: MatDialogRef<EditMessageDialogComponent>,
    public service: AppService, private toastrService: ToastrService,
    public appService: AppService,

    @Inject(MAT_DIALOG_DATA) public data: any,) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    console.log(this.data['source'])
    this.editMessage = this.data['source']['content']['text']
  }

  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  editMessageContent() {
    try {
      let URL = '';
      let param = {
        messageId: this.data['source']['_id'],
        text: this.editMessage,
        type: this.data['source']['content']['type']
      }

      URL = `${API.domain + API.endPoint.editMessage}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL, httpHeaders).then((data: any) => {
        console.log(data);
        if (data['success']) {
          this.editMessage = data['result']['content']['text']
          console.log(this.editMessage)
          this.dialogRef.close();
          this.closeActivityAtDialog.emit(null);
        } else {
          this.showWarningToaster('Unable to edit message.', 'Warning');
        }
      })
    } catch (err) {
      this.showWarningToaster('Unable to edit message.', 'Warning');
      console.log(err);
    }
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title, {
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
}
