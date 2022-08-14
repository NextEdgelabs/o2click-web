import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api'
import { AssignTaskComponent } from '../assign-task/assign-task.component';
import { ResponseUploadFileComponent } from '../response-upload-file/response-upload-file.component';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.scss']
})
export class OrderDetailsComponent implements OnInit {
  isLoading: boolean = true;
  isChatBoxOpen: Boolean = false;
  defaultView: Boolean = true;
  isDocumentViewOpen: Boolean = false;
  workDetails: any = [];
  workOrderId: any;
  listOfMessages: any = [
    {
      type: 'text',
      content: 'What do you want know more about consultation services ? ',
      sender: '123',
      dateTime: new Date(),
    },
    {
      type: 'text',
      content: 'Hi how are you?',
      sender: '234',
      dateTime: new Date(),
    },
    {
      type: 'audio',
      content: 'https://printent.s3.ap-south-1.amazonaws.com/audio_1.mp3',
      sender: '123',
      dateTime: new Date(),
    },
    {
      type: 'text',
      content: 'Hi how are you?',
      sender: '234',
      dateTime: new Date(),
    },
    {
      type: 'image',
      content: 'https://printent.s3.ap-south-1.amazonaws.com/Screenshot%20%281%29.png',
      sender: '123',
      dateTime: new Date(),
    },
    {
      type: 'text',
      content: 'Hi how are you?',
      sender: '234',
      dateTime: new Date(),
    },
  ];
  address: any;
  assignedEmployeeName: any

  userDetail: any
  constructor(private service: AppService, private route: Router, private matDialog: MatDialog, private _Activatedroute: ActivatedRoute) {

    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {

    this.workOrderId = this._Activatedroute.snapshot.paramMap.get("id");
    this.fetchMessageOfOrderChat();
    // this.fetchAssignedEmployee()
  }
  closeDocumentView() {
    this.isChatBoxOpen = false;
    this.defaultView = true;
    this.isDocumentViewOpen = false;
  }
  openDocumentView() {
    this.isDocumentViewOpen = true;
    this.isChatBoxOpen = false;
    this.defaultView = false;
  }

  OpenChatBox() {
    this.isChatBoxOpen = true;
    this.defaultView = false;
    this.isDocumentViewOpen = false;
  }
  closeChatBoxView() {
    this.isChatBoxOpen = false;
    this.defaultView = true;
    this.isDocumentViewOpen = false;
  }
  // fetchAssignedEmployee() {
  //   try {
  //     let URL = '';
  //     let param = {
  //       id: this.workDetails.employee,
  //     }
  //     URL = `${API.domain + API.endPoint.fetchAssignedEmployee}`;

  //     this.service.postMethod(param, URL).then((data: any) => {
  //       console.log(data);
  //       this.assignedEmployeeName = data.result.fullName
  //       console.log(this.assignedEmployeeName)
  //     });

  //   } catch (err) {
  //     console.log(err)
  //   }
  // }

  assignTask() {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = { source: this.workOrderId };
    console.log(dialogConfigAssgin.data);
    dialogConfigAssgin.panelClass = 'custom-dialog-container';
    dialogConfigAssgin.width = '75vw';
    dialogConfigAssgin.maxWidth = '60vw';
    dialogConfigAssgin.maxHeight = '20rem';
    let dialogRef = this.matDialog.open(AssignTaskComponent, dialogConfigAssgin);
    dialogRef.updatePosition(dialogConfigAssgin.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(async (res: null) => {
      if (res == null) {
        return;
      } else {
        console.log(res);
        this.workDetails = res['result'];
        // this.workDetails.employee = res['result']['employee'];
        // this.workDetails.employeeServiceStatus = res['result']['employee'];
      }
    });

  }

  reassignEmployee() {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = { employeeId: this.workDetails.employee['_id'] };
    dialogConfigAssgin.width = '75vw';
    dialogConfigAssgin.maxWidth = '60vw';
    dialogConfigAssgin.maxHeight = '20rem';
    dialogConfigAssgin.panelClass = "custom-dialog-container";
    let dialogRefedit = this.matDialog.open(AssignTaskComponent, dialogConfigAssgin);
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

  setServiceStatus(data: any) {
    try {
      let URL = '';
      let param = {
        service_Id: this.workDetails._id,
        status: data
      }
      URL = `${API.domain + API.endPoint.setFinalServiceStatus}`;
      this.service.postMethod(param, URL).then((data: any) => {
        console.log(data);
        if (data['success']) {
          this.workDetails.employeeServiceStatus = data['result']['employeeServiceStatus'];
          console.log(this.workDetails.employeeServiceStatus);
        }
      })
    } catch (err) {
      console.log(err);
    }
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchDetailsWithId + `/${this.workOrderId}`}`;
      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.workDetails = data.result;
          console.log(this.workDetails);
          this.isLoading = false;
        }
      })

    } catch (err) {
      this.workDetails = []
      console.log(err);
    }
  }

  fetchMessageOfOrderChat() {
    try {
      let param = {};
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchMessageOfOrderChat}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.listOfMessages = data.result;
          console.log(this.listOfMessages);
        }
        this.getDetails();
      })

    } catch (err) {
      this.listOfMessages = [];
      this.getDetails();
      console.log(err);
    }
  }

  openDialog() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: this.workOrderId };
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '75vw';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '20rem';
    let dialogRef = this.matDialog.open(ResponseUploadFileComponent, dialogConfig);
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(async (res: null) => {
      if (res == null) {
        return;
      } else {
        console.log(res)
        if (res['result']) {
          var status = "Completed"
          this.setServiceStatus(status);
        }
      }
    });
  }

}
