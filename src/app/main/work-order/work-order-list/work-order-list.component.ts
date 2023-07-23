import { Component, OnInit } from '@angular/core';
import { AppService } from '../../../app.service';
import { API } from '../../../api';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-work-order-list',
  templateUrl: './work-order-list.component.html',
  styleUrls: ['./work-order-list.component.scss'],
})
export class WorkOrderListComponent implements OnInit {
  Page = 1;
  value: any = 0;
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
  constructor(
    private service: AppService,
    private ActivatedRoute: ActivatedRoute,
    private route: Router
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {
    this.getNewWorkOrder(event, '');
    this.fetchSiteStats();
    this.value = this.ActivatedRoute.snapshot.paramMap.get('tab');
    if (this.value == 0) {
      this.getNewWorkOrder(event, 'Pending');
    }
    if (this.value == 1) {
      this.getNewWorkOrder(event, 'Assigned');
    }
    if (this.value == 2) {
      this.getNewWorkOrder(event, 'Inprogress');
    }
    if (this.value == 3) {
      this.getNewWorkOrder(event, 'Stuck');
    }
    if (this.value == 4) {
      this.getNewWorkOrder(event, 'Overdue');
    }
    if (this.value == 5) {
      this.getNewWorkOrder(event, 'Completed');
    }
    if (this.value == 6) {
      this.getNewWorkOrder(event, 'Cancelled');
    }
  }

  Onchange(event: any) {
    this.tabStatus = event.tab['textLabel'];
    this.getNewWorkOrder(event, '');
  }

  getNewWorkOrder(event: any, onBackEvent: any) {
    this.isLoading = true;
    try {
      let URL = '';

      if (onBackEvent != '') {
        var Currentstatus: any = onBackEvent;
      } else {
        if (this.tabStatus == '') {
          var Currentstatus: any = 'Pending';
        } else if (this.tabStatus == 'New') {
          var Currentstatus: any = 'Pending';
        } else {
          var Currentstatus: any = event.tab['textLabel'];
        }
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
  goToDetails(data: any, tab: any) {
    this.route.navigate([
      '/main/workorders/order-details',
      { id: data._id, tab: tab },
    ]);
  }
}
