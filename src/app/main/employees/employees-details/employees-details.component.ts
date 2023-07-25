import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as e from 'express';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';

@Component({
  selector: 'app-employees-details',
  templateUrl: './employees-details.component.html',
  styleUrls: ['./employees-details.component.scss'],
})
export class EmployeesDetailsComponent implements OnInit {
  employeeId: any;
  workOrder: any = [];
  employeeDetails: any = [];
  isLoading: boolean = true;
  userDetails: any;
  constructor(
    private _Activatedroute: ActivatedRoute,
    private service: AppService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.employeeId = this._Activatedroute.snapshot.paramMap.get('id');
    this.getDetails();

    this.fetchWorkOrder();
  }

  backHandler() {
    this.route.navigate(['/main/employees']);
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${
        API.domain +
        API.endPoint.fetchEmployeeDetailsWithId +
        `/${this.employeeId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.employeeDetails = data.result;
        }
        this.isLoading = false;
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  goToEditDetails() {
    this.route.navigate([
      'main/employees/edit-employees-details',
      { id: this.employeeId },
    ]);
  }
  fetchWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        _id: this.employeeId,
      };
      URL = `${API.domain + API.endPoint.fetchOrderWithEmployeeId}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.workOrder = data.result;
          }
          this.isLoading = false;
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
