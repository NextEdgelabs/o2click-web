import { HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { GenerateIndividualReportComponent } from '../generate-individual-report/generate-individual-report.component';
import { Location } from '@angular/common';
import { io } from 'socket.io-client';
import { environment } from 'src/environments/environment';

export interface ReportInfo {
  _id: string;
  status: string;
  type: string;
  fileName: string;
  employee: any;
  fileLink: string;

  startedAt: Date;
  endedAt: Date;

  createdAt: Date;
  updatedAt: Date;

  isActive: boolean;
  isDeleted: boolean;
}
@Component({
  selector: 'app-list-individual-report',
  templateUrl: './list-individual-report.component.html',
  styleUrls: ['./list-individual-report.component.scss'],
})
export class ListIndividualReportComponent {
  socket: any;
  Page = 1;
  count = 50;
  limit = 100;
  skip = 0;
  searchString: any = '';
  isLoading: boolean = true;
  isLoadingExtraData: boolean = false;
  listOfReport: Array<ReportInfo> = [];
  listOfReportToDisplay: Array<ReportInfo> = [];
  filterObject: any;
  userDetails: any;
  reportType: any;
  constructor(
    private service: AppService,
    private _activatedRoute: ActivatedRoute,
    private _location: Location,
    private route: Router,
    private matDialog: MatDialog
  ) {
    this.socket = io(environment.SOCKET_ENDPOINT, {
      forceNew: true,
      transports: ['websocket'],
    });
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    this._activatedRoute.queryParamMap.subscribe((params) => {
      let allParam: any = { ...params.keys, ...params };
      this.reportType = allParam['params']['type'];
    });
    if (this.reportType == '') {
      this._location.back();
    }
  }

  ngOnInit(): void {
    this.fetchAllReport();
  }

  fetchAllReport() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        limit: this.limit,
        skip: this.skip,
        type: this.getReportType(this.reportType),
      };
      URL = `${API.domain + API.endPoint.fetchAllReport}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.listOfReport = data.result;
            this.listOfReportToDisplay = [...this.listOfReport];
          }
          this.setupSocketConnection();
          this.isLoading = false;
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  fetchExtraListData(load: boolean) {
    this.isLoadingExtraData = load;
    try {
      let param = {
        limit: this.limit,
        skip: this.skip,
        type: this.getReportType(this.reportType),
      };
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchAllReport}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            data['result'].forEach((report: any) => {
              this.listOfReport.push(report);
            });
            this.listOfReportToDisplay = this.listOfReport;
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

    if (this.Page * this.count >= this.listOfReport.length - this.count * 3) {
      this.skip = this.skip + this.limit;
      if (!this.isLoadingExtraData) this.fetchExtraListData(false);
    } else if (this.Page * this.count >= this.listOfReport.length) {
      this.skip = this.skip + this.limit;
      this.fetchExtraListData(true);
    }
  }
  async searchReport(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfReportToDisplay = [...this.listOfReport];
    if (this.searchString != '') {
      this.listOfReportToDisplay.forEach((report: any) => {
        if (
          String(report['fileName'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(
            report['fileLink'] != null && report['fileLink'] != undefined
              ? report['fileLink']
              : 'NA'
          )
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase())
        ) {
          tempList.push(report);
        }
      });
      this.listOfReportToDisplay = [...tempList];
    } else {
      this.listOfReportToDisplay = [...this.listOfReport];
    }
  }
  getTimeDifference(end: any, start: any) {
    var startDate = new Date(end);
    var endDate = new Date(start);
    var seconds = (endDate.getTime() - startDate.getTime()) / 1000;
    return seconds;
  }
  downloadReportXl(purchaseOrder: any) {
    window.open(purchaseOrder['fileLink'], '_blank');
  }
  getReportType(type: string) {
    let val: string = '';
    switch (type) {
      case 'employee':
        val = 'Employee';
        break;

      default:
        break;
    }
    return val;
  }
  generateReport() {
    const dialog = new MatDialogConfig();
    dialog.data = { type: this.getReportType(this.reportType) };
    dialog.panelClass = 'custom-dialog-container';
    dialog.maxWidth = '60vw';
    dialog.maxHeight = '80vh';
    let dialogRef = this.matDialog.open(
      GenerateIndividualReportComponent,
      dialog
    );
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
          if (res['result'] != null && res['result'] != undefined) {
            this.listOfReport.push(res['result']);
            this.listOfReportToDisplay = this.listOfReport;
          }
        }
      }
    );
  }

  setupSocketConnection() {
    this.socket.on('report-status', (report: any) => {
      if (this.getReportType(this.reportType) == report['type']) {
        let isExist = false;
        let index = -1;
        this.listOfReport.forEach((reportEntry: ReportInfo, i: number) => {
          if (reportEntry['_id'] == report['_id']) {
            isExist = true;
            index = i;
          }
        });
        if (isExist) {
          this.listOfReport[index] = report;
        } else {
          this.listOfReport.push(report);
        }
      }
    });
  }
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}
