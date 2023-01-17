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
  listOfUsers: any = [];
  listOfUsersToDisplay: any = [];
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
            this.listOfUsers = res.result;
            this.isLoading = false;
            if (res['result'].length == 0) {
              this.data = false;
            } else {
              this.data = true;
            }

            this.listOfUsersToDisplay = this.listOfUsers;
          }
        });
    } catch (err) {
      console.log(err);
      this.isLoading = false;
    }
  }

  async searchUser(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfUsersToDisplay = [...this.listOfUsers];
    if (this.searchString != '') {
      this.listOfUsersToDisplay.forEach((transa: any) => {
        if (
          String(transa['fullName'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['phone'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) 
        ) {
          tempList.push(transa);
        }
      });
      this.listOfUsersToDisplay = [...tempList];
    } else {
      this.listOfUsersToDisplay = [...this.listOfUsers];
    }
  }

  goTODetails(id: any) {
    this.route.navigate(['/main/users/users-details', { id: id }]);
  }
}
