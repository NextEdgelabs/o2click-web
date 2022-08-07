import { Component, OnInit } from '@angular/core';
import { ChartDataset, ChartType } from 'chart.js';
import { AppService } from '../../../app.service';
import { API } from '../../../api'
import { Router } from '@angular/router';

@Component({
  selector: 'app-work-order-list',
  templateUrl: './work-order-list.component.html',
  styleUrls: ['./work-order-list.component.scss']
})
export class WorkOrderListComponent implements OnInit {

  
  newWorkOrder:any = [];
  assignedWorkOrder:any = [];
  inprogressWorkOrder:any = [];
  overdueWorkOrder:any = [];
  completedWorkOrder:any =[];

  constructor(private service: AppService , private route:Router) {}
  ngOnInit(): void {
    this.getNewWorkOrder();
    this.getAssignedWorkOrder();
    this.getCompletedWorkOrder();
    this.getInprogressWorkOrder();
    this.getDueWorkOrder();
  }

  getNewWorkOrder(){
    try {
      let URL = '';
      let param ={
        status : 'Pending'
      }
      URL = `${API.domain + API.endPoint.fetchNewRequest}`;

      this.service.postMethod(param,URL).then((data: any) => {
        console.log(data)
        this.newWorkOrder=data.result
      });

    } catch (err) {
      console.log(err)
    }
  }
  getAssignedWorkOrder(){
    try {
      let URL = '';
      let param ={
        status : 'Assigned'
      }
      URL = `${API.domain + API.endPoint.fetchAssignedRequest}`;

      this.service.postMethod(param,URL).then((data: any) => {
        console.log(data)
        this.assignedWorkOrder=data.result
      });

    } catch (err) {
      console.log(err)
    }
  }
  getInprogressWorkOrder(){
    try {
      let URL = '';
      let param ={
        status : 'Inprogress'
      }
      URL = `${API.domain + API.endPoint.fetchInprogressRequest}`;

      this.service.postMethod(param,URL).then((data: any) => {
        console.log(data)
        this.inprogressWorkOrder=data.result
      });

    } catch (err) {
      console.log(err)
    }

  }
  getDueWorkOrder(){
    try {
      let URL = '';
      
      URL = `${API.domain + API.endPoint.fetchOverdueRequest}`;

      this.service.getMethod(URL).then((data: any) => {
        console.log(data)
        this.overdueWorkOrder=data.result
      });

    } catch (err) {
      console.log(err)
    }
  }


  getCompletedWorkOrder(){
    try {
      let URL = '';
      let param ={
        status : 'Completed'
      }
      URL = `${API.domain + API.endPoint.fetchCompletedRequest}`;

      this.service.postMethod(param,URL).then((data: any) => {
        console.log(data)
        this.completedWorkOrder=data.result
      });

    } catch (err) {
      console.log(err)
    }
  }







  goToDetails(data:any){
    // console.log(data);
    // this.service.setData(data)
    // this.route.navigate(['/main/workorders/order-details'])
    try{

      let URL = '';
      let param ={
        workOrderId: data._id
      }
      URL = `${API.domain + API.endPoint.fetchDetailsWithId+`/${param.workOrderId}`}`;

    }catch(err){
      console.log(err);
    }
  }


}
