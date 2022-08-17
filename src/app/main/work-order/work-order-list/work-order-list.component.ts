import { Component, OnInit } from '@angular/core';
import { ChartDataset, ChartType } from 'chart.js';
import { AppService } from '../../../app.service';
import { API } from '../../../api'
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-work-order-list',
  templateUrl: './work-order-list.component.html',
  styleUrls: ['./work-order-list.component.scss']
})
export class WorkOrderListComponent implements OnInit {

  isLoading: boolean = true;
  newWorkOrder: any = [];
  assignedWorkOrder: any = [];
  inprogressWorkOrder: any = [];
  overdueWorkOrder: any = [];
  completedWorkOrder: any = [];
  userDetail: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);

  }
  ngOnInit(): void {
    this.getNewWorkOrder();
    this.getAssignedWorkOrder();
    this.getCompletedWorkOrder();
    this.getInprogressWorkOrder();
    this.getDueWorkOrder();
  }

  getNewWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        status: 'Pending'
      }
      URL = `${API.domain + API.endPoint.fetchNewRequest}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.service.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL,httpHeaders).then((data: any) => {
        console.log(data);
        this.newWorkOrder = data.result;
        this.isLoading = false;
      });

    } catch (err) {
      this.isLoading = true;
      console.log(err);
    }
  }
  getAssignedWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        status: 'Assigned'
      }
      URL = `${API.domain + API.endPoint.fetchAssignedRequest}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.service.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL,httpHeaders).then((data: any) => {
        console.log(data)
        this.assignedWorkOrder = data.result;
        this.isLoading = false;
      });

    } catch (err) {
      this.isLoading = true;
      console.log(err)
    }
  }
  getInprogressWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        status: 'Inprogress'
      }
      URL = `${API.domain + API.endPoint.fetchInprogressRequest}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.service.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL,httpHeaders).then((data: any) => {
        console.log(data);
        this.inprogressWorkOrder = data.result;
        this.isLoading = false;
      });

    } catch (err) {
      this.isLoading = true;
      console.log(err);
    }

  }
  getDueWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchOverdueRequest}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.service.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL,httpHeaders).then((data: any) => {
        console.log(data);
        this.overdueWorkOrder = data.result;
        this.isLoading = false;
      });

    } catch (err) {
      this.isLoading = true;
      console.log(err);
    }
  }
  getCompletedWorkOrder() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        status: 'Completed'
      }
      URL = `${API.domain + API.endPoint.fetchCompletedRequest}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.service.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL,httpHeaders).then((data: any) => {
        console.log(data);
        this.completedWorkOrder = data.result;
        this.isLoading = false;
      });

    } catch (err) {
      this.isLoading = true;
      console.log(err);
    }
  }
  goToDetails(data: any) {
    this.route.navigate(['/main/workorders/order-details', { id: data._id }])
  }


}
