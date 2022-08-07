import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api'
import { AssignTaskComponent } from '../assign-task/assign-task.component';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.scss']
})
export class OrderDetailsComponent implements OnInit {

  workDetails: any= [];
  
  address: any;
  assignedEmployeeName:any
  constructor(private service: AppService, private route: Router, private matDialog: MatDialog,) { }

  ngOnInit(): void {


    this.workDetails = this.service.getData()
    if (this.workDetails == null) {
      this.route.navigate(['main/workorders'])
    }
    try {
      let URL = '';
      let param = {
        id: this.workDetails.employee,
      }
      URL = `${API.domain + API.endPoint.fetchAssignedEmployee}`;

      this.service.postMethod(param, URL).then((data: any) => {
        console.log(data);
        this.assignedEmployeeName=data.result.fullName
        console.log(this.assignedEmployeeName)
      });

    } catch (err) {
      console.log(err)
    }
  }

  assignTask() {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = {};
    dialogConfigAssgin.width = '75vw';
    dialogConfigAssgin.maxWidth = '60vw';
    dialogConfigAssgin.maxHeight = '20rem';
    let dialogRefedit = this.matDialog.open(AssignTaskComponent ,{ panelClass: 'custom-dialog-container' });
    dialogRefedit.updatePosition(dialogConfigAssgin.position);
    dialogRefedit.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRefedit.componentInstance.closeActivityAtDialog.subscribe(async (res: null) => {
      if (res == null) {
        return;
      }
    });

  }

  reassignEmployee(){
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = {};
    dialogConfigAssgin.width = '75vw';
    dialogConfigAssgin.maxWidth = '60vw';
    dialogConfigAssgin.maxHeight = '20rem';
    let dialogRefedit = this.matDialog.open(AssignTaskComponent ,{ panelClass: 'custom-dialog-container' });
    dialogRefedit.updatePosition(dialogConfigAssgin.position);
    dialogRefedit.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRefedit.componentInstance.closeActivityAtDialog.subscribe(async (res: null) => {
      if (res == null) {
        return;
      }
    });
  }

  setServiceStatus(data:any){
    try{
      let URL = '';
      let param ={
        service_Id: this.workDetails._id,
        status: data.value
      }
      URL = `${API.domain + API.endPoint.setFinalServiceStatus}`;
      this.service.postMethod(param, URL).then((data:any)=>{
        console.log(data);
        if(data['success']){
          this.workDetails.employeeServiceStatus=data.value;
        }
      })
    }catch(err){
      console.log(err);
    }
  }

}
