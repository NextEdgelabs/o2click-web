import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ResponseConfirmationComponent } from '../../work-order/response-confirmation/response-confirmation.component';
import { SettingMainModule } from '../../setting/setting-main/setting-main.module';
import { HttpHeaders } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-services-list',
  templateUrl: './services-list.component.html',
  styleUrls: ['./services-list.component.scss'],
})
export class ServicesListComponent implements OnInit {
  Page = 1;
  services: any = [];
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
            data['result'].forEach(
              (element: { isDeletedCompletely: boolean }) => {
                if (element.isDeletedCompletely == false) {
                  this.services.push(element);
                }
              }
            );
            this.services.reverse();
            this.isLoading = false;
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

  // onSearch(event: any) {
  //   this.searchTxt = event;
  //   console.log(event.length)
  //   if(event.length>1){
  //    this.services=[];
  //       this.fetchService();
  //   }
  // // }
  // emptySearchString(event: any) {
  //   if (event.value == '') {
  //     this.services = [];
  //     this.fetchService();
  //     // this.searched = false;
  //   }
  // }

  async searchUser() {
    if (this.searchString != '') {
      try {
        clearTimeout(this.timer);
        this.isLoading = true;
        this.searched = true;
        this.services = [];
        this.fetchService();
      } catch (error) {
        this.isLoading = false;
        this.services = [];
      }
    } else {
      this.services = [];
      this.fetchService();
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
          this.services = [];
          this.fetchService();
        } catch (error) {
          this.isLoading = false;
          this.services = [];
        }
      } else {
        this.services = [];
        this.fetchService();
      }
    }, 2000);
    // this.dateResult = null;
  }

  onchange(value: any, service: any) {
    let status, isDeletedCompletely: any;
    if (value._checked == false) {
      status = true;
    } else {
      status = false;
    }
    console.log(value);
    let param = {
      status: status,
      isDeletedCompletely: false,
      id: service._id,
    };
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
          }
        });
    } catch (err) {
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
      ResponseConfirmationComponent,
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
