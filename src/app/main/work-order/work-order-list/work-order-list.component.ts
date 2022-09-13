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

  isLoading: boolean = false;
  tabStatus = '';
  data:any;
  message:any;
  workOrders: any = [];
  size:any = [];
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
  }

  // getNewWorkOrder(){
  //   this.isLoading = true;
  //   try {
  //     let URL = '';
  //     let param ={
  //       status : 'Pending'
  //     }
  //     URL = `${API.domain + API.endPoint.fetchNewRequest}`;

  //     this.service.postMethod(param,URL).then((data: any) => {
  //       console.log(data);
  //       this.newWorkOrder=data.result;
  //       this.isLoading = false;
  //     });

  //   } catch (err) {
  //     this.isLoading = true;
  //     console.log(err);
  //   }
  // }
  // getAssignedWorkOrder(){
  //   this.isLoading = true;
  //   try {
  //     let URL = '';
  //     let param ={
  //       status : 'Assigned'
  //     }
  //     URL = `${API.domain + API.endPoint.fetchAssignedRequest}`;

  //     this.service.postMethod(param,URL).then((data: any) => {
  //       console.log(data)
  //       this.assignedWorkOrder=data.result;
  //       this.isLoading = false;
  //     });

  //   } catch (err) {
  //     this.isLoading = true;
  //     console.log(err)
  //   }
  // }
  // getInprogressWorkOrder(){
  //   this.isLoading = true;
  //   try {
  //     let URL = '';
  //     let param ={
  //       status : 'Inprogress'
  //     }
  //     URL = `${API.domain + API.endPoint.fetchInprogressRequest}`;

  //     this.service.postMethod(param,URL).then((data: any) => {
  //       console.log(data);
  //       this.inprogressWorkOrder=data.result;
  //       this.isLoading = false;
  //     });

  //   } catch (err) {
  //     this.isLoading = true;
  //     console.log(err);
  //   }

  // }
  // getDueWorkOrder(){
  //   this.isLoading = true;
  //   try {
  //     let URL = '';

  //     URL = `${API.domain + API.endPoint.fetchOverdueRequest}`;

  //     this.service.getMethod(URL).then((data: any) => {
  //       console.log(data);
  //       this.overdueWorkOrder=data.result;
  //       this.isLoading = false;
  //     });

  //   } catch (err) {
  //     this.isLoading = true;
  //     console.log(err);
  //   }
  // }
  // getCompletedWorkOrder(){
  //   this.isLoading = true;
  //   try {
  //     let URL = '';
  //     let param ={
  //       status : 'Completed'
  //     }
  //     URL = `${API.domain + API.endPoint.fetchCompletedRequest}`;

  //     this.service.postMethod(param,URL).then((data: any) => {
  //       console.log(data);
  //       this.completedWorkOrder=data.result;
  //       this.isLoading = false;
  //     });

  //   } catch (err) {
  //     this.isLoading = true;
  //     console.log(err);
  //   }
  // }

  Onchange(event: any) {
    this.tabStatus = event.tab['textLabel'];
    this.getNewWorkOrder(event)
  }

  getNewWorkOrder(event: any) {
    this.isLoading = true;
    try {
      let URL = '';

      if (this.tabStatus == '') {
        var Currentstatus: any = 'Pending'

      } else if (this.tabStatus == 'New') {
        var Currentstatus: any = 'Pending'

      } else {
        var Currentstatus: any = event.tab['textLabel'];
      }
      console.log(this.tabStatus)
      let param = {
        status: Currentstatus
      }
      URL = `${API.domain + API.endPoint.fetchWorkOrders}`; 333
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL, httpHeaders).then((data: any) => {
       if(data['success']){
        // console.log(data)
        this.workOrders = data.result;
        if(data['result'].length == 0){
          this.data = false;
        }else{
          this.data =true;
        }
        this.size = this.workOrders
        this.workOrders.reverse();
        this.isLoading = false;
       }
       else{
        this.isLoading = true;
        this.data=false;
       }
      });

    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  goToDetails(data: any) {
    this.route.navigate(['/main/workorders/order-details', { id: data._id }])
  }


}
