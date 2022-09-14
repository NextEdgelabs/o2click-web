import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.scss'],
})
export class EmployeesListComponent implements OnInit {
  Employees: any = [];
  isLoading: Boolean = false;
  userDetail: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.isLoading = true;
    try {
      let URL = '';
      var param;
      if (this.userDetail['role'] == 'Admin') {
        param = {
          managers: true,
        };
      } else {
        param = {
          managers: false,
        };
      }
      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            console.log(data);
            this.Employees = data.result;
            this.isLoading = false;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  goToDetails(data: any) {
    this.route.navigate(['main/employees/employees-details', { id: data._id }]);
  }
}
