import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as e from 'express';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api'

@Component({
  selector: 'app-employees-details',
  templateUrl: './employees-details.component.html',
  styleUrls: ['./employees-details.component.scss']
})
export class EmployeesDetailsComponent implements OnInit {
  employeeId: any;
  workOrder:any = [];
  employeeDetails: any = [];
  isLoading: boolean = true;
  constructor(private _Activatedroute: ActivatedRoute, private service: AppService, private route: Router) { }

  ngOnInit(): void {
    this.employeeId = this._Activatedroute.snapshot.paramMap.get("id");
    this.getDetails();
   
    this.fetchWorkOrder();
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchEmployeeDetailsWithId + `/${this.employeeId}`}`;
      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.employeeDetails = data.result;
        }
        this.isLoading = false;
      })

    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  goToEditDetails() {
    this.route.navigate(['main/employees/edit-employees-details', { id: this.employeeId }])
  }
  fetchWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        _id: this.employeeId
      };
      URL = `${API.domain + API.endPoint.fetchOrderWithEmployeeId}`;
      this.service.postMethod(param,URL).then((data: any) => {
        if (data['success']) {
          this.workOrder = data.result;
        }
        this.isLoading = false;
      })
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
