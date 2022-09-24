import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Chart, ChartType } from 'chart.js';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  isLoading: Boolean = false;
  data: any = [];
  userDetail:any
  constructor(private service: AppService) {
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
  }

  getData() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchDashboardData}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL,httpHeaders).then((data: any) => {
        this.data = data.result;
        console.log(this.data)
        this.isLoading = false;
      });
    } catch (err) {
      console.log(err);
    }
  }
}
