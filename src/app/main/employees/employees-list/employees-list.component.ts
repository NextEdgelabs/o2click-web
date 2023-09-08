import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';
import { DropDownItem } from '../../1component/dropdown/dropdown.component';
import { ToastrService } from 'ngx-toastr';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DeleteEmployeeComponent } from '../delete-employee/delete-employee.component';
import { FileNameDialogComponent } from '../../report-individual/file-name-dialog/file-name-dialog.component';

@Component({
  selector: 'app-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.scss'],
})
export class EmployeesListComponent implements OnInit {
  listOfEmployee: any = [];
  listOfEmployeesToDisplay: any = [];
  Page = 1;
  limit = 100;
  skip = 0;
  count = 50;
  searchString: any = '';
  isLoadingExtraData: boolean = false;
  isLoading: Boolean = false;
  userDetail: any;
  isGenerateReportLoading: boolean = false;
  value: any;

  dropDownItem: Array<DropDownItem> = [
    {
      label: 'Assign Task 0',
      value: 'Assign Task 0',
      suffixText: '',
      defaultSelected: false,
    },

    {
      label: 'Assign Task < 3',
      value: 'Assign Task < 3',
      suffixText: '',
      defaultSelected: false,
    },
    {
      label: 'Assign Task > 3',
      value: 'Assign Task > 3',
      suffixText: '',
      defaultSelected: false,
    },
    {
      label: 'Clear Filter',
      value: 'Clear Filter',
      suffixText: '',
      defaultSelected: false,
    },
  ];
  dropDownStyle: any = {
    width: '200px',
  };
  suffixStyle: any = {
    'background-color': '#1cbb8c',
    color: '#00000',
  };

  constructor(
    private service: AppService,
    private matDialog: MatDialog,
    private toastrService: ToastrService,
    private route: Router
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchEmployee(this.value);
  }

  gotoReport() {
    this.route.navigate(['/main/employees/report'], {
      queryParams: { type: 'employee' },
    });
  }

  fetchEmployee(value: any) {
    this.isLoading = true;
    try {
      let URL = '';
      var param;
      if (this.userDetail['role'] == 'Admin') {
        param = {
          managers: true,
          value: this.value,
          searchString: this.searchString,
          limit: this.limit,
          skip: this.skip,
        };
      } else {
        param = {
          managers: false,
          limit: this.limit,
          skip: this.skip,
          value: this.value,
          searchString: this.searchString,
        };
      }
      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            console.log(data);
            this.listOfEmployee = data.result;
            this.isLoading = false;
            this.listOfEmployeesToDisplay = this.listOfEmployee;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  fetchExtraListData(load: boolean) {
    this.isLoadingExtraData = load;
    try {
      var param;
      if (this.userDetail['role'] == 'Admin') {
        param = {
          managers: true,
          value: this.value,
          searchString: this.searchString,
          limit: this.limit,
          skip: this.skip,
        };
      } else {
        param = {
          managers: false,
          limit: this.limit,
          skip: this.skip,
          value: this.value,
          searchString: this.searchString,
        };
      }
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            data['result'].forEach((corporate: any) => {
              this.listOfEmployee.push(corporate);
            });
            this.listOfEmployeesToDisplay = [...this.listOfEmployee];
          }
          this.isLoadingExtraData = false;
        });
    } catch (err) {
      this.isLoadingExtraData = false;
      console.log(err);
    }
  }
  pageChanged(event: any) {
    this.Page = event;
    console.log(event);

    if (this.Page * this.count >= this.listOfEmployee.length - this.count * 3) {
      this.skip = this.skip + this.limit;
      if (!this.isLoadingExtraData) this.fetchExtraListData(false);
    } else if (this.Page * this.count >= this.listOfEmployee.length) {
      this.skip = this.skip + this.limit;
      this.fetchExtraListData(true);
    }
  }

  changeToActive(id: any) {
    var status = false;
    this.listOfEmployee.forEach((element: any) => {
      if (element['_id'] == id) {
        element['isDeleted'] = false;
      }
    });
    this.onchange(status, id);
  }
  changeToInActive(id: any) {
    var status = true;
    this.listOfEmployee.forEach((element: any) => {
      if (element['_id'] == id) {
        element['isDeleted'] = true;
      }
    });
    this.onchange(status, id);
  }

  downloadReport() {
    const dialog = new MatDialogConfig();
    dialog.data = {};
    dialog.panelClass = 'custom-dialog-container';
    dialog.width = '40em';
    dialog.maxWidth = '45em';
    dialog.height = 'fit-content';
    dialog.maxHeight = '40vh';
    let dialogRef = this.matDialog.open(FileNameDialogComponent, dialog);
    dialogRef.updatePosition(dialog.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          if (
            res['fileName'] != null &&
            res['fileName'] != undefined &&
            res['fileName'] != ''
          ) {
            this.generateReport(res['fileName']);
          }
        }
      }
    );
  }
  generateReport(fileName: string) {
    this.isGenerateReportLoading = true;
    try {
      let URL = '';
      let param = {
        fileName: fileName,
        value: this.value,
        searchedString: this.searchString,
      };
      URL = `${API.domain + API.endPoint.generateEmployeeReport}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.showSuccessToaster(
              'Report is being generated.It will reflect under report section within few minutes',
              'Please Wait'
            );
          } else {
            this.showWarningToaster(
              'Unable to generate report. Try again',
              'Warning'
            );
          }
          this.isGenerateReportLoading = false;
        });
    } catch (err) {
      this.isGenerateReportLoading = false;
      this.showWarningToaster(
        'Unable to generate report. Try again',
        'Warning'
      );
      console.log(err);
    }
  }

  onchange(status: any, id: any) {
    try {
      let URL = '';
      let param = {
        status: status,
        id: id,
      };
      URL = `${API.domain + API.endPoint.changeEmployeeStatus}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.showSuccessToaster(
              'Employee status changed successfully',
              'Success'
            );
          } else {
            this.showWarningToaster(
              'Unable to change employee status',
              'Warning'
            );
          }
        });
    } catch (err) {
      this.showWarningToaster('Unable to change employee status', 'Warning');
      console.log(err);
    }
  }

  deleteEmployee(id: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {};
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '66.8rem';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '22rem';
    let dialogRef = this.matDialog.open(DeleteEmployeeComponent, dialogConfig);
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
            this.isLoading = true;
            try {
              let URL = '';

              URL = `${API.domain + API.endPoint.deleteEmployee + `/${id}`}`;
              const httpHeaders = new HttpHeaders({
                Authorization: `Bearer ${this.userDetail['accessToken']}`,
              });
              this.service
                .getMethodWithToken(URL, httpHeaders)
                .then((data: any) => {
                  if (data['success']) {
                    this.isLoading = false;
                    this.showSuccessToaster(
                      'Employee deleted successfully',
                      'Success'
                    );
                    this.fetchEmployee(this.value);
                  } else {
                    this.isLoading = false;
                    this.showWarningToaster(
                      'Unable to deleted employee',
                      'Warning'
                    );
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

  async searchUser(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfEmployeesToDisplay = [...this.listOfEmployee];
    if (this.searchString != '') {
      this.listOfEmployeesToDisplay.forEach((transa: any) => {
        if (
          String(transa['fullName'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['phone'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['completedCount'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['assignedCount'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['overdueCount'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase())
        ) {
          tempList.push(transa);
        }
      });
      this.listOfEmployeesToDisplay = [...tempList];
    } else {
      this.listOfEmployeesToDisplay = [...this.listOfEmployee];
    }
  }

  goToDetails(id: any) {
    this.route.navigate(['main/employees/employees-details', { id: id }]);
  }
  callBackHandler(event: any) {
    //console.log(event);
    switch (event) {
      case 'Assign Task 0':
        this.value = 'zero';
        this.fetchEmployee(this.value);
        break;
      case 'Assign Task < 3':
        this.value = 'lessThen3';
        console.log(this.value);
        this.fetchEmployee(this.value);
        break;
      case 'Assign Task > 3':
        this.value = 'greaterThenThree';
        this.fetchEmployee(this.value);
        break;

      case 'Clear Filter':
        this.value = 'clearFilter';
        this.fetchEmployee(this.value);
        break;

      default:
        break;
    }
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
