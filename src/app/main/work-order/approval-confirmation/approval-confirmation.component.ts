import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { API } from '../../../api';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AppService } from 'src/app/app.service';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-approval-confirmation',
  templateUrl: './approval-confirmation.component.html',
  styleUrls: ['./approval-confirmation.component.scss'],
})
export class ApprovalConfirmationComponent implements OnInit {
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  userDetail: any;
  constructor(
    public dialogRef: MatDialogRef<ApprovalConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private matDialog: MatDialog,
    private service: AppService
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    console.log(this.data.source);
  }
  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  okhandler() {
    try {
      let param = this.data.source;
      let URL = '';
      URL = `${API.domain + API.endPoint.setIsApprovedTrue}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.service.userDetail['accessToken']}`,
      });
      console.log(httpHeaders);
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            console.log(data);
            this.closeActivityAtDialog.emit({ isApproved: true });
          }
          this.dialogRef.close();
        });
    } catch (err) {
      console.log(err);
    }
  }

  reject() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit({ yes: true });
  }
}
