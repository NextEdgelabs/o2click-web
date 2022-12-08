import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
})
export class UsersListComponent implements OnInit {
  users: any = [];
  data: any;
  isLoading: boolean = false;
  Page = 1;
  address: any;
  timer: any;
  searchString: String = '';
  userDetails: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        searchString: this.searchString,
      };
      URL = `${API.domain + API.endPoint.fetchAllUsers}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((res: any) => {
          if (res['success']) {
            this.users = res.result;
            this.isLoading = false;
            if (res['result'].length == 0) {
              this.data = false;
            } else {
              this.data = true;
            }
          }
        });
    } catch (err) {
      console.log(err);
      this.isLoading = false;
    }
  }

  async searchUser() {
    if (this.searchString != '') {
      try {
        clearTimeout(this.timer);
        this.isLoading = true;
        this.users = [];
        this.getdata();
      } catch (error) {
        this.isLoading = false;
        this.users = [];
      }
    } else {
      this.users = [];
      this.getdata();
    }
    // this.dateResult = null;
  }

  // this.dateResult = null;
  async searchUserWhileTyping() {
    clearTimeout(this.timer);
    this.timer = setTimeout(async () => {
      if (this.searchString != '') {
        try {
          this.isLoading = true;
          this.users = [];
          this.getdata();
        } catch (error) {
          this.isLoading = false;
          this.users = [];
        }
      } else {
        this.users = [];
        this.getdata();
      }
    }, 2000);
  }

  goTODetails(user: any) {
    this.service.setUserData(user);
    this.route.navigate(['/main/users/users-details']);
  }
}
