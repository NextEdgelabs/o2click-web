import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';


@Component({
  selector: 'app-user-notification',
  templateUrl: './user-notification.component.html',
  styleUrls: ['./user-notification.component.scss'],
})
export class UserNotificationComponent implements OnInit {
  isLoading: Boolean = false;
  userDetails: any;
  notifications: any = [];
  constructor(
    private service: AppService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchEmployeeNotification();
    console.log(this.notifications);
  }

  fetchEmployeeNotification() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        user: true,
      };

      URL = `${API.domain + API.endPoint.fetchNotification}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.isLoading = false;
            this.notifications = data['result'];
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
          if (data['result']) {
            this.isLoading = false;
            this.router.navigate(['/main/workorders/order-details', { id: data['result']._id }])
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
