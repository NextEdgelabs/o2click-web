import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';
import { AssignTaskComponent } from '../assign-task/assign-task.component';
import { ResponseUploadFileComponent } from '../response-upload-file/response-upload-file.component';
import { HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApprovalConfirmationComponent } from '../approval-confirmation/approval-confirmation.component';
import { MediaDialogComponent } from '../../inbox/media-dialog/media-dialog.component';
import { EditMessageDialogComponent } from '../../inbox/edit-message-dialog/edit-message-dialog.component';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';
import { formatDate } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { ChatSocketioService } from '../chatSocketio.service';
import { DomSanitizer } from '@angular/platform-browser';
import { AudioRecorderComponent } from '../../inbox/audio-recorder/audio-recorder.component';
import { PastServicesDetailsComponent } from '../past-services-details/past-services-details.component';
import { SelectWithdrawalAmountComponent } from '../select-withdrawal-amount/select-withdrawal-amount.component';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.scss'],
})
export class OrderDetailsComponent implements OnInit {
  @ViewChild('audioOption') audioPlayerRef!: ElementRef;

  istrue: Boolean = false;
  address: any;
  finalResponsedocView: Boolean = false;
  isDocViewClicked: Boolean = false;
  FileContent: any;
  FileContentExtension: any;
  isLoading: boolean = true;
  docView: Boolean = false;
  audioView: Boolean = false;
  isChatBoxOpen: Boolean = false;
  defaultView: Boolean = true;
  isDocumentViewOpen: Boolean = false;
  customerStatus: any;
  isMessageSendLoading: Boolean = false;
  workDetails: any = [];
  documents: any = [];
  audio: any = [];
  tab: any;
  workOrderId: any;
  textMessage: string = '';
  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = [];
  defaultFileContent: any;
  chatView: any;

  listOfMessage$: Observable<any> | undefined;
  assignedEmployeeName: any;
  myHeaders = new Headers();
  formdata = new FormData();

  userDetail: any;
  maxStartDate: any;
  constructor(
    private service: AppService,
    private route: Router,
    private matDialog: MatDialog,
    private toastrService: ToastrService,
    private domSanitizer: DomSanitizer,
    public chatSockerService: ChatSocketioService,
    private _Activatedroute: ActivatedRoute
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    this.route.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  ngOnInit(): void {
    this.workOrderId = this._Activatedroute.snapshot.paramMap.get('id');
    this.tab = this._Activatedroute.snapshot.paramMap.get('tab');
    this.chatView = this._Activatedroute.snapshot.paramMap.get('chatView');
    this.chatSockerService.workOrderId = this.workOrderId;
    this.chatSockerService.chatRoomId = this.workOrderId;
    this.chatSockerService.fetchNewMessageCount();
    if (this.chatView) {
      // this.isChatBoxOpen = true;
      this.OpenChatBox();
    } else {
      this.isChatBoxOpen = false;
    }
    this.chatSockerService.workOrderId = this.workOrderId;
    this.getDetails();
  }

  backHandler() {
    if (this.tab == 'New' || this.tab == 'Pending') {
      this.route.navigate(['/main/workorders', { tab: 0 }]);
    }
    if (this.tab == 'Assigned') {
      this.route.navigate(['/main/workorders', { tab: 1 }]);
    }
    if (this.tab == 'Inprogress') {
      this.route.navigate(['/main/workorders', { tab: 2 }]);
    }
    if (this.tab == 'Stuck') {
      this.route.navigate(['/main/workorders', { tab: 3 }]);
    }
    if (this.tab == 'Overdue') {
      this.route.navigate(['/main/workorders', { tab: 4 }]);
    }
    if (this.tab == 'Completed') {
      this.route.navigate(['/main/workorders', { tab: 5 }]);
    }
    if (this.tab == 'Cancelled') {
      this.route.navigate(['/main/workorders', { tab: 6 }]);
    }
  }

  sanitize(url: string) {
    return this.domSanitizer.bypassSecurityTrustUrl(url);
  }
  closeDocumentView() {
    this.isChatBoxOpen = false;
    this.defaultView = true;
    this.isDocumentViewOpen = false;
  }
  openDocumentView() {
    this.finalResponsedocView = true;
    this.isChatBoxOpen = false;
    this.defaultView = false;
  }

  rejectOrder(id: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: 'Reject Work Order' };
    console.log(dialogConfig.data);
    dialogConfig.width = '66.8rem';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '22rem';
    let dialogRef = this.matDialog.open(
      SelectWithdrawalAmountComponent,
      dialogConfig
    );
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          if (res['success']) {
            const dialogConfig = new MatDialogConfig();
            dialogConfig.data = { source: 'Reject Work Order' };
            console.log(dialogConfig.data);
            dialogConfig.width = '66.8rem';
            dialogConfig.maxWidth = '60vw';
            dialogConfig.maxHeight = '22rem';
            let dialogRef = this.matDialog.open(
              ApprovalConfirmationComponent,
              dialogConfig
            );
            dialogRef.updatePosition(dialogConfig.position);
            dialogRef.afterClosed().subscribe((result: undefined) => {
              if (result != undefined) {
              }
            });
            dialogRef.componentInstance.closeActivityAtDialog.subscribe(
              async (response: null) => {
                if (response == null) {
                  return;
                } else {
                  if (response['yes']) {
                    try {
                      let URL = '';
                      let param = {
                        workOrderId: id,
                        withdrawal: res['data'],
                      };
                      URL = `${API.domain + API.endPoint.rejectWorkOrder}`;
                      const httpHeaders = new HttpHeaders({
                        Authorization: `Bearer ${this.userDetail['accessToken']}`,
                      });
                      this.service
                        .postMethodWithToken(param, URL, httpHeaders)
                        .then((data: any) => {
                          console.log(data);
                          if (data['success']) {
                            this.getDetails();
                          }
                        });
                    } catch (err) {
                      console.log(err);
                    }
                  }
                }
              }
            );
          }
          // if (res['yes']) {
          //   try {
          //     let URL = '';
          //     let param = {
          //       workOrderId: id,
          //     };
          //     URL = `${API.domain + API.endPoint.rejectWorkOrder}`;
          //     const httpHeaders = new HttpHeaders({
          //       Authorization: `Bearer ${this.userDetail['accessToken']}`,
          //     });
          //     this.service
          //       .postMethodWithToken(param, URL, httpHeaders)
          //       .then((data: any) => {
          //         console.log(data);
          //         if (data['success']) {
          //           this.getDetails();
          //         }
          //       });
          //   } catch (err) {
          //     console.log(err);
          //   }
          // }
        }
      }
    );
  }

  OpenChatBox() {
    this.isChatBoxOpen = true;
    if (this.isChatBoxOpen) {
      this.chatSockerService.workOrderId = this.workOrderId;
      this.chatSockerService.chatRoomId = this.workOrderId;
      this.chatSockerService.fetchMessageOfOrderChat();
    }
    // this.fetchMessageOfOrderChat();
    this.defaultView = false;
    this.isDocumentViewOpen = false;
  }
  closeChatBoxView() {
    this.isChatBoxOpen = false;
    this.defaultView = true;
    this.isDocumentViewOpen = false;
    this.chatSockerService.fetchNewMessageCount();
    this.route.navigate([
      '/main/workorders/order-details',
      { id: this.workOrderId, tab: this.tab },
    ]);
  }

  assignTask() {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = { id: this.workOrderId };
    console.log(dialogConfigAssgin.data);
    dialogConfigAssgin.panelClass = 'custom-dialog-container';
    dialogConfigAssgin.width = '60vw';
    dialogConfigAssgin.height = '68vh';
    // dialogConfigAssgin.height = '35rem';
    let dialogRef = this.matDialog.open(
      AssignTaskComponent,
      dialogConfigAssgin
    );
    dialogRef.updatePosition(dialogConfigAssgin.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          console.log(res);
          this.workDetails = res['result'];
          // this.workDetails.employee = res['result']['employee'];
          // this.workDetails.employeeServiceStatus = res['result']['employee'];
        }
      }
    );
  }

  pastService(id: any) {
    const dialogPastService = new MatDialogConfig();
    dialogPastService.data = { id: id };
    dialogPastService.panelClass = 'custom-dialog-container';
    dialogPastService.width = '60vw';
    dialogPastService.height = '68vh';
    // dialogPastService.height = '35rem';
    let dialogRef = this.matDialog.open(
      PastServicesDetailsComponent,
      dialogPastService
    );
    dialogRef.updatePosition(dialogPastService.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
        }
      }
    );
  }

  goToDetails(id: any) {
    this.route.navigate(['main/employees/employees-details', { id: id }]);
  }

  goToUserDetails(id: any) {
    this.route.navigate(['main/users/users-details', { id: id }]);
  }

  reassignEmployee(id: any) {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = { id: id };
    dialogConfigAssgin.width = '60vw';
    dialogConfigAssgin.height = '68vh';
    // dialogConfigAssgin.maxHeight = '20rem';
    dialogConfigAssgin.panelClass = 'custom-dialog-container';
    let dialogRefedit = this.matDialog.open(
      AssignTaskComponent,
      dialogConfigAssgin
    );
    dialogRefedit.updatePosition(dialogConfigAssgin.position);
    dialogRefedit.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRefedit.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          this.getDetails();
        }
      }
    );
  }

  setServiceStatus(status: any) {
    try {
      let data = status.value;
      let URL = '';
      let param = {
        service_Id: this.workDetails._id,
        status: data,
      };
      console.log(data);
      console.log(param);
      URL = `${API.domain + API.endPoint.setFinalServiceStatus}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.workDetails.employeeServiceStatus =
              data['result']['employeeServiceStatus'];
            console.log(this.workDetails.employeeServiceStatus);
          }
        });
    } catch (err) {
      console.log(err);
    }
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${
        API.domain + API.endPoint.fetchDetailsWithId + `/${this.workOrderId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.workDetails = data.result;
          this.documents = this.workDetails.documents;
          this.audio = this.workDetails.audioNotes;
          this.maxStartDate =
            this.workDetails.customerDueDate != null &&
            this.workDetails.customerDueDate != undefined
              ? (this.maxStartDate = formatDate(
                  new Date(this.workDetails.customerDueDate),
                  'yyyy-MM-dd',
                  'en-US'
                ))
              : new Date();
          for (const key in this.workDetails.customer['addresses']['0']) {
            this.address = this.workDetails.customer['addresses']['0'][
              'residence'
            ]
              ? this.workDetails.customer['addresses']['0']['residence']
              : '' + this.workDetails.customer['addresses']['0']['city']
              ? this.workDetails.customer['addresses']['0']['city']
              : '' + this.workDetails.customer['addresses']['0']['state']
              ? this.workDetails.customer['addresses']['0']['state']
              : '' + this.workDetails.customer['addresses']['0']['pincode']
              ? this.workDetails.customer['addresses']['0']['pincode']
              : '';
            //   : '' + '' + this.workDetails.customer['addresses']['0']['area'];
            // ''
            //   ? this.workDetails.customer['addresses']['0']['area']
            //   : '' + '' + this.workDetails.customer['addresses']['0']['city'];
            // ''
            //   ? this.workDetails.customer['addresses']['0']['city']
            //   : '' + '' + this.workDetails.customer['addresses']['0']['state'];
            // ''
            //   ? this.workDetails.customer['addresses']['0']['state']
            //   : '' +
            //     '' +
            //     this.workDetails.customer['addresses']['0']['pincode'];
            // '' ? this.workDetails.customer['addresses']['0']['pincode'] : '';
            console.log('hello', this.address);
          }
          this.customerStatus = data.result.customerServiceStatus;

          if (
            data.result.customerServiceStatus == 'Completed' &&
            data['result'].finalResponse['documents'].length != 0
          ) {
            this.selectedFileContent =
              data['result'].finalResponse['documents'];
            console.log(this.selectedFileContent);
            this.selectedFileContent.forEach((element: any) => {
              let Extension = String(element['name']).split('.')[
                String(element['name']).split('.').length - 1
              ];
              this.selectedFileContentExtension.push(Extension);
            });
            console.log(this.selectedFileContentExtension);
          }
        }
        this.isLoading = false;
      });
    } catch (err) {
      this.workDetails = [];
      this.isLoading = false;
      console.log(err);
    }
  }

  handleKeyDownEvent(e: any) {
    if (e.key == 'Enter' && !e.shiftKey) {
      // prevent default behavior
      e.preventDefault();
    }
  }
  async sendMessage() {
    this.isMessageSendLoading = true;

    if (this.textMessage == '') {
      return false;
    }
    // if (this.selectedImage != null) {
    //   this.formdata.set('image', this.selectedImage);
    // }
    let content: any = {
      type: 'Text',
      text: this.textMessage,
    };

    this.formdata.set('sender', this.userDetail['userId']);
    this.formdata.set('sentBy', this.userDetail['role']);
    this.formdata.set('workOrderId', this.workOrderId);
    this.formdata.set('content', JSON.stringify(content));

    this.myHeaders.set(
      'Authorization',
      `Bearer ${this.userDetail['accessToken']}`
    );
    var requestOptions: RequestInit = {
      method: 'POST',
      headers: this.myHeaders,
      body: this.formdata,
      redirect: 'follow',
    };
    let URL: any;
    URL = `${API.domain + API.endPoint.createNewMessage}`;
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.isMessageSendLoading = false;

                this.textMessage = '';
              } else {
                this.isMessageSendLoading = false;
              }
            });
          }
        })
        .catch((error) => {
          this.isMessageSendLoading = false;
          console.log('error', error);
        });

      return;
    } catch (error) {
      this.isMessageSendLoading = false;
    }
    return;
  }

  setServiceStatusCompleted(status: any) {
    try {
      let URL = '';
      let param = {
        service_Id: this.workDetails._id,
        status: status,
      };
      console.log(param);
      URL = `${API.domain + API.endPoint.setFinalServiceStatus}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.workDetails.employeeServiceStatus =
              data['result']['employeeServiceStatus'];
            this.workDetails.finalResponse = data['result']['finalResponse'];
            console.log(this.workDetails.employeeServiceStatus);
          }
        });
    } catch (err) {
      console.log(err);
    }
  }

  openDialog() {
    let param = {
      workOrderId: this.workOrderId,
      Status: 'Completed',
    };
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: this.workOrderId };
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '75vw';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '20rem';
    let dialogRef = this.matDialog.open(
      ResponseUploadFileComponent,
      dialogConfig
    );
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result == undefined) {
        this.customerStatus = this.workDetails.customerServiceStatus;
      }
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          console.log(res);
        } else {
          console.log(res);
          if (res['result']) {
            // console.log("hello",res['result'])
            // var status = 'Completed';
            // this.setServiceStatusCompleted(status)
            this.getDetails();
          }
        }
      }
    );
  }

  openApprovalDialog(message: any) {
    let param = {
      messageId: message._id,
    };
    console.log(param);
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: param };
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '75vw';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '20rem';
    let dialogRef = this.matDialog.open(
      ApprovalConfirmationComponent,
      dialogConfig
    );
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          console.log(res);
          if (res['isApproved']) {
            message.isApproved = true;
          }
        }
      }
    );
  }
  openEditDialog(message: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: message };
    console.log(dialogConfig.data);
    let dialogRef = this.matDialog.open(
      EditMessageDialogComponent,
      dialogConfig
    );
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          console.log(res);
          if (res['isApproved']) {
            message.isApproved = true;
          }
        }
      }
    );
  }

  downloadImage(url: any) {
    window.open(url);
  }

  downloadDoc(url: any) {
    window.open(url);
  }
  changeDueDate(event: any, id: any) {
    console.log(event.value);
    try {
      let URL = '';
      let param = {
        dueDate: event.value,
        id: id,
      };
      console.log(param);
      URL = `${API.domain + API.endPoint.updateEmployeeDueDate}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.workDetails.employeeDueDate =
              data['result']['employeeDueDate'];
            console.log(data);
            this.showSuccessToaster(
              'Employee Due Date updated successfully.',
              'Success'
            );
          }
        });
    } catch (err) {
      this.showWarningToaster(
        'Unable to update employee due date.Please try again',
        'Alert'
      );
      console.log(err);
    }
  }
  getFileExtension(url: string) {
    let urlChunk = url.split('.');
    return urlChunk[urlChunk.length - 1];
  }

  openInsetDocumentDialog(event: any) {
    let param = {
      doc: event.target.files[0],
      workOrderId: this.workOrderId,
    };
    console.log(param);
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: param };
    console.log(dialogConfig.data);
    // dialogConfig.panelClass = 'custom-dialog-container';
    // dialogConfig.width = '75vw';
    // dialogConfig.maxWidth = '60vw';
    // dialogConfig.maxHeight = '20rem';
    let dialogRef = this.matDialog.open(MediaDialogComponent, dialogConfig);
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          console.log(res);
          if (res['result']) {
          }
        }
      }
    );
  }
  openAudioRecorderDialog() {
    let param = {
      workOrderId: this.workOrderId,
    };
    console.log(param);
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: param };
    console.log(dialogConfig.data);
    let dialogRef = this.matDialog.open(AudioRecorderComponent, dialogConfig);
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          console.log(res);
          if (res['result']) {
          }
        }
      }
    );
  }

  deletedMessage(message: any) {
    try {
      let URL = '';
      let param = {
        messageId: message['_id'],
      };
      console.log(param);
      URL = `${API.domain + API.endPoint.deleteMessage}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            console.log(data);
          }
          this.showSuccessToaster('Message Deleted successfully.', 'Success');
        });
    } catch (err) {
      this.showWarningToaster(
        'Unable to delete message.Please try again',
        'Alert'
      );
      console.log(err);
    }
  }

  openDocView() {
    this.docView = true;
    this.defaultView = false;
  }
  openAudioView() {
    this.audioView = true;
    this.defaultView = false;
  }
  closeAudioView() {
    this.audioView = false;
    this.defaultView = true;
  }
  closeDocView() {
    this.docView = false;
    this.defaultView = true;
  }
  view(url: any) {
    window.open(url);
    // this.docView = false;
    // this.defaultView = false;
    // this.isDocViewClicked = true;
    // console.log(value);
    // this.FileContent = value.fileUrl;
    // console.log(this.FileContent);
    // this.FileContentExtension = String(value.name ).split('.')[
    //   String(value.name).split('.').length - 1
    // ];
    // console.log(this.FileContentExtension);
  }
  close() {
    this.defaultView = true;
    this.docView = false;
    this.audioView = false;
    this.isDocViewClicked = false;
  }
  closeFinalResponseView() {
    this.finalResponsedocView = false;
    this.defaultView = true;
  }
  playAudio(file: any) {
    let audio = new Audio();
    audio.src = `${file}`;
    audio.load();
    audio.play();
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
