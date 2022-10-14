import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';

@Component({
  selector: 'app-users-details',
  templateUrl: './users-details.component.html',
  styleUrls: ['./users-details.component.scss'],
})
export class UsersDetailsComponent implements OnInit {
  isLoading: boolean = true;
  userDetails: any;
  userServiceDetails: any;
  PendingService: any = [];
  userDetail:any
  newArr: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.userDetails = this.service.getUserData();
    console.log(this.userDetails)
    console.log(this.userDetails);
    if (this.userDetails == null) {
      this.route.navigate(['main/users']);
    }
    this.getData();
    console.log(this.userDetails);
  }
  getData() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        id: this.userDetails._id,
      };
      URL = `${API.domain + API.endPoint.fetchUserEnrollService}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          this.userServiceDetails = data.result;
          this.userServiceDetails.forEach((element: any) => {
            if (element.customerServiceStatus == 'Pending') {
              this.PendingService.push(element);
            }
          });
          this.PendingService.sort(
            (a: any, b: any) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          console.log(this.PendingService);
          this.isLoading = false;
        });
    } catch (err) {
      console.log(err);
      this.isLoading = false;
    }
  }
}
