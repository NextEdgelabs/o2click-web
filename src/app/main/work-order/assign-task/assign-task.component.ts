import { Component, EventEmitter, Inject, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { API } from '../../../api';
import { AppService } from '../../../app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-assign-task',
  templateUrl: './assign-task.component.html',
  styleUrls: ['./assign-task.component.scss'],
  encapsulation: ViewEncapsulation.None

})
export class AssignTaskComponent implements OnInit {
  Employees: any
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, private route: Router, public dialogRef: MatDialogRef<AssignTaskComponent>, private service: AppService) {
    dialogRef.disableClose = true;
  }

  ngOnInit(): void {

    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;

      this.service.getMethod(URL).then((data: any) => {
        console.log(data)
        this.Employees = data.result
      });

    } catch (err) {
      console.log(err)
    }

  }

  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }


  AssignEmployee(employee: any) {
    let URL = `${API.domain + API.endPoint.assignTask}`;
    let data = this.service.getData();

    let param = {
      service_Id: data._id,
      employee_Id: employee,
      status: "Assigned"
    }
    console.log(param)
    this.service.postMethod(param, URL).then((data: any) => {
      console.log(data)
      this.Employees = data.result;
      this.dialogRef.close();
      this.closeActivityAtDialog.emit(null);
      this.route.navigate(['/main/order-details'])
    });
  }

}
