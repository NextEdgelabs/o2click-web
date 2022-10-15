import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Chart, ChartType } from 'chart.js';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ExpreesServiceModelComponent } from './exprees-service-model/exprees-service-model.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  isLoading: Boolean = false;
  data: any = [];
  userDetail: any;
  revenue:any;
  debit:any;
  credit:any;
  modelView:any;
  count:any;
  constructor(private service: AppService, private matDialog: MatDialog,private _Activatedroute : ActivatedRoute) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  public barChartOptions = {
    scaleShowVerticalLines: false,
    responsive: true,
  };
  public lineChartLabels = [
    '2000',
    '2001',
    '2002',
    '2003',
    '2004',
    '2005',
    '2006',
  ];
  public lineChartType: ChartType = 'line';
  public lineChartLegend = true;
  public lineChartData = [
    { data: [75, 49, 89, 31, 86, 35, 50], label: 'Series A' },
    { data: [48, 38, 65, 39, 66, 17, 80], label: 'Series B' },
  ];

  ngOnInit(): void {
    this.getData();
    // this.openModel();
    // this.expressServiceCount();
    this.modelView = this._Activatedroute.snapshot.paramMap.get('expressView');
    if(this.modelView){
      this.openModel();
    }
  }

  getData() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchDashboardData}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        this.data = data.result;
        // this.revenue = data.result.revenue[1].totalAmount - data.result.revenue[0].totalAmount;
        data.result.revenue.forEach((element:any) => {
            if(element._id == 'Debit'){
              this.debit = element.totalAmount;
            }else{
              this.credit = element.totalAmount;
            }
        });
        this.revenue = this.debit - this.credit;
        this.isLoading = false;
      });
    } catch (err) {
      console.log(err);
    }
  }

  // expressServiceCount() {
  //   this.isLoading = true;
  //   try {
  //     let URL = '';

  //     URL = `${API.domain + API.endPoint.fetchExpressServiceCount}`;
  //     const httpHeaders = new HttpHeaders({
  //       Authorization: `Bearer ${this.userDetail['accessToken']}`,
  //     });
  //     this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
  //       this.count = data.result;
  //       console.log(this.count)
  //     });
  //   } catch (err) {
  //     console.log(err);
  //   }
  // }


  openModel() {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = { value : this.count};
    dialogConfigAssgin.width = '40vw';
    dialogConfigAssgin.height = '40vh';
    dialogConfigAssgin.panelClass = 'custom-Notification-container';
    let dialogRefedit = this.matDialog.open(
      ExpreesServiceModelComponent,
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
        }
      }
    );
  }
}
