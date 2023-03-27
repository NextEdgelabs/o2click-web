import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ResponseConfirmationComponent } from '../../work-order/response-confirmation/response-confirmation.component';
import { SettingMainModule } from '../../setting/setting-main/setting-main.module';
import { HttpHeaders } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { DeleteServiceComponent } from '../delete-service/delete-service.component';

@Component({
  selector: 'app-services-list',
  templateUrl: './services-list.component.html',
  styleUrls: ['./services-list.component.scss'],
})
export class ServicesListComponent implements OnInit {
  Page = 1;
  listOfServices: any = [];
  listOfServiecsToDisplay: any = [];
  searchString: any = '';
  activeServices: any = [];
  isLoading: Boolean = false;
  isDeletedByButton: any = [];
  isDeleted: any;
  timer: any;
  searched: any;
  userDetails: any;
  constructor(
    private service: AppService,
    private route: Router,
    private matDialog: MatDialog,
    private toastrService: ToastrService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchService();
  }

  changeToActive(id: any) {
    var status = false;
    this.listOfServices.forEach((element: any) => {
      if (element['_id'] == id) {
        element['isDeleted'] = false;
      }
    });
    this.onchange(status, id);
  }
  changeToInActive(id: any) {
    var status = true;
    this.listOfServices.forEach((element: any) => {
      if (element['_id'] == id) {
        element['isDeleted'] = true;
      }
    });
    this.onchange(status, id);
  }

  fetchService() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        searchString: this.searchString,
      };
      URL = `${API.domain + API.endPoint.fetchAllServices}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.listOfServices = []
            data['result'].forEach(
              (element: { isDeletedCompletely: boolean }) => {
                if (element.isDeletedCompletely == false) {
                  this.listOfServices.push(element);
                }
              }
            );
            this.listOfServices.reverse();
            this.isLoading = false;
            this.listOfServiecsToDisplay = this.listOfServices;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  goToDetails(id: any) {
    this.route.navigate(['/main/services/services-details', { id: id }]);
  }

  async searchUser(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfServiecsToDisplay = [...this.listOfServices];
    if (this.searchString != '') {
      this.listOfServiecsToDisplay.forEach((transa: any) => {
        if (
          String(transa['name'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa.price['normal'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['createdAt'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase())
        ) {
          tempList.push(transa);
        }
      });
      this.listOfServiecsToDisplay = [...tempList];
    } else {
      this.listOfServiecsToDisplay = [...this.listOfServices];
    }
  }

  onchange(status: any, id: any) {
    try {
      let URL = '';
      let param = {
        status: status,
        isDeletedCompletely: false,
        id: id,
      };
      URL = `${API.domain + API.endPoint.setServiceStatus}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.showSuccessToaster(
              'Service status changed successfully',
              'Success'
            );
          } else {
            this.showWarningToaster(
              'Unable to change service status',
              'Warning'
            );
          }
        });
    } catch (err) {
      this.showWarningToaster('Unable to change service status', 'Warning');
      console.log(err);
    }
  }

  changeStatus(service: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {};
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '66.8rem';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '22rem';
    let dialogRef = this.matDialog.open(
      DeleteServiceComponent,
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
          if (res['yes']) {
            let param = {
              id: service._id,
              status: true,
              isDeletedCompletely: true,
            };
            this.isLoading = true;
            try {
              let URL = '';

              URL = `${API.domain + API.endPoint.setServiceStatus}`;
              const httpHeaders = new HttpHeaders({
                Authorization: `Bearer ${this.userDetails['accessToken']}`,
              });
              this.service
                .postMethodWithToken(param, URL, httpHeaders)
                .then((data: any) => {
                  if (data['success']) {
                    this.showSuccessToaster(
                      'Service deleted successfully',
                      'Success'
                    );
                    this.fetchService();
                  }
                });
            } catch (err) {
              this.isLoading = false;
              this.showWarningToaster('Unable to deleted service', 'Warning');
              console.log(err);
            }
          }
        }
      }
    );
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
