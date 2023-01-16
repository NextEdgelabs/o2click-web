import { Component, OnInit } from '@angular/core';
import { AppService } from '../../../app.service';
import { API } from '../../../api';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-work-order-list',
  templateUrl: './work-order-list.component.html',
  styleUrls: ['./work-order-list.component.scss'],
})
export class WorkOrderListComponent implements OnInit {
  Page = 1;
  isLoading: boolean = false;
  tabStatus = '';
  data: any;
  stats: any = [];
  message: any;
  workOrders: any = [];
  size: any = [];
  assignedWorkOrder: any = [];
  inprogressWorkOrder: any = [];
  overdueWorkOrder: any = [];
  completedWorkOrder: any = [];
  userDetail: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {
    this.getNewWorkOrder(event);
    this.fetchSiteStats();
  }

  Onchange(event: any) {
    this.tabStatus = event.tab['textLabel'];
    this.getNewWorkOrder(event);
  }

  getNewWorkOrder(event: any) {
    this.isLoading = true;
    try {
      let URL = '';

      if (this.tabStatus == '') {
        var Currentstatus: any = 'Pending';
      } else if (this.tabStatus == 'New') {
        var Currentstatus: any = 'Pending';
      } else {
        var Currentstatus: any = event.tab['textLabel'];
      }
      console.log(this.tabStatus);
      let param = {
        status: Currentstatus,
      };
      URL = `${API.domain + API.endPoint.fetchWorkOrders}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            // console.log(data)
            this.workOrders = data.result;
            if (data['result'].length == 0) {
              this.data = false;
            } else {
              this.data = true;
            }
            this.size = this.workOrders;
            this.workOrders.reverse();
            this.isLoading = false;
          } else {
            this.isLoading = true;
            this.data = false;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  fetchSiteStats() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchSiteStats}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        this.stats = data.result;
        this.isLoading = false;
      });
    } catch (err) {
      console.log(err);
    }
  }
  goToDetails(data: any) {
    this.route.navigate(['/main/workorders/order-details', { id: data._id }]);
  }
}
