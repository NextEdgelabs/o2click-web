import { HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Inject, OnInit, Output,Input } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit {
  @Output() closeDropDwn: EventEmitter<any> = new EventEmitter();

  isLoading: Boolean = false;
  userDetails: any;
  tabStatus = '';
  employee:any;
  notifications: any = [];

  // @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(
    // public dialogRef: MatDialogRef<NotificationComponent>,
    // @Inject(MAT_DIALOG_DATA) public data: any,
    private service: AppService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    console.log(this.close);
  }

  ngOnInit(): void {
    this.fetchNotification(event);

  }
  close() {
    this.closeDropDwn.emit(true);
  }
  Onchange(event: any) {
    this.tabStatus = event.tab['textLabel'];
    this.fetchNotification(event);
  }

  fetchNotification(event: any) {
    this.isLoading = true;
    try {
      let URL = '';
      // if (this.tabStatus == '') {
      //   var type: any = 'employee'

      // } else {
      //   var type: any = event.tab['textLabel'];
      // }
      // console.log(this.tabStatus)
      
      // let param = {
      //   type: type
      // }

      URL = `${API.domain + API.endPoint.fetchNotification}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken({}, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.isLoading = false;
            this.notifications = data['result'];
            if(data['result'].length == 0){
              // this.data = false;
            }else{
              // this.data =true;
            }
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  
  redirect(info:any){
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        id: info.featureId
      };

      URL = `${API.domain + API.endPoint.redirectToNotification}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['result']['order'].length != 0) {
            this.isLoading = false;
            this.closeDropDwn.emit(true);
            this.route.navigate(['/main/workorders/order-details', { id: data['result']['order'][0]._id }]);
            
          }
          if(data['result']['transaction'].length != 0 ){
            this.isLoading = false; this.closeDropDwn.emit(true);
            this.route.navigate(['main/transaction/transaction-details', { id: data['result']['transaction'][0]._id }]);
            // this.close();
          }
          if(data['result']['message'].length != 0 ){
            this.isLoading = false; this.closeDropDwn.emit(true);
            this.route.navigate(['/main/workorders/order-details', { id: data['result']['message'][0].workOrder, chatView: true}]);
            
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
