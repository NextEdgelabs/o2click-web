import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { API } from '../../../api';
import { AppService } from '../../../app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-assign-task',
  templateUrl: './assign-task.component.html',
  styleUrls: ['./assign-task.component.scss'],
})
export class AssignTaskComponent implements OnInit {
  Employees: any = [];
  searchString: any = '';
  isLoading: Boolean = false;
  timer: any;
  searched: any;
  size: any = [];
  userDetail: any;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();

  constructor(
    public dialogRef: MatDialogRef<AssignTaskComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: AppService,
    private route: Router
  ) {
    // dialogRef.disableClose = true;
    console.log(data);
    console.log(data['employeeId']);
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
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
      let param = {
        searchString: this.searchString,
      };
      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data1: any) => {
          if (data1['success']) {
            console.log(data1);
            if (
              this.data['employeeId'] != null &&
              this.data['employeeId'] != undefined
            ) {
              data1.result.forEach((emp: any) => {
                if (emp['_id'] != this.data['employeeId']) {
                  this.Employees.push(emp);
                }
              });
            } else {
              this.Employees = data1.result;
            }

            this.size = this.Employees;
          }
        });
    } catch (err) {
      console.log(err);
    }
  }

  AssignEmployee(employee: any) {
    let URL = `${API.domain + API.endPoint.assignTask}`;

    let param = {
      service_Id: this.data.id,
      employee_Id: employee,
      status: 'Assigned',
    };
    console.log(param);
    const httpHeaders = new HttpHeaders({
      Authorization: `Bearer ${this.userDetail['accessToken']}`,
    });
    this.service
      .postMethodWithToken(param, URL, httpHeaders)
      .then((data: any) => {
        if (data['success']) {
          this.Employees = data.result;
          this.dialogRef.close();
          this.closeActivityAtDialog.emit({ result: data.result });
        } else {
          this.closeActivityAtDialog.emit(null);
        }
      });
  }

  async searchUser() {
    if (this.searchString != '') {
      try {
        clearTimeout(this.timer);
        this.isLoading = true;
        this.searched = true;
        this.Employees = [];
        this.fetchAllEmployee();
      } catch (error) {
        this.isLoading = false;
        this.Employees = [];
      }
    } else {
      this.Employees = [];
      this.fetchAllEmployee();
    }
    // this.dateResult = null;
  }

  // this.dateResult = null;
  async searchUserWhileTyping() {
    clearTimeout(this.timer);
    this.timer = setTimeout(async () => {
      if (this.searchString != '') {
        try {
          this.isLoading = true;
          this.searched = true;
          this.Employees = [];
          this.fetchAllEmployee();
        } catch (error) {
          this.isLoading = false;
          this.Employees = [];
        }
      } else {
        this.Employees = [];
        this.fetchAllEmployee();
      }
    }, 2000);
    // this.dateResult = null;
  }
}
