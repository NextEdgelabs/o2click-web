import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { API } from '../../../api';
import { AppService } from '../../../app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-assign-task',
  templateUrl: './assign-task.component.html',
  styleUrls: ['./assign-task.component.scss'],
})
export class AssignTaskComponent implements OnInit {
  Employees: any = [];
  size: any = [];
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();

  constructor(public dialogRef: MatDialogRef<AssignTaskComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: AppService
    , private route: Router) {
    // dialogRef.disableClose = true;
    console.log(data);
    console.log(data['employeeId']);
    console.log("hello");
  }

  ngOnInit(): void {

    this.fetchAllEmployee();
  }

  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }

  fetchAllEmployee() {
    try {
      let URL = '';
      this.Employees = [];
      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;

      this.service.postMethod({}, URL).then((data1: any) => {
        if (data1['success']) {
          console.log(data1);
          if (this.data['employeeId'] != null && this.data['employeeId'] != undefined) {
            data1.result.forEach((emp: any) => {
              if (emp['_id'] != this.data['employeeId']) {
                this.Employees.push(emp);
              }
            });
          } else {
            this.Employees = data1.result;
         
          }
          // console.log("hello ", this.Employees)
          // for controlling the style
          this.size = this.Employees
        }
      });

    } catch (err) {
      console.log(err);
    }
  }

  AssignEmployee(employee: any) {
    let URL = `${API.domain + API.endPoint.assignTask}`;


    let param = {
      service_Id: this.data.source,
      employee_Id: employee,
      status: "Assigned"
    }
    console.log(param)
    this.service.postMethod(param, URL).then((data: any) => {
      if (data['success']) {
        this.Employees = data.result;
        this.dialogRef.close();
        this.closeActivityAtDialog.emit({ result: data.result });
      } else {
        this.closeActivityAtDialog.emit(null);

      }
    });
  }

}
