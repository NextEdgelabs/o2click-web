import { HttpHeaders } from '@angular/common/http';
import {
  Component,
  ViewChild,
  ElementRef,
  OnInit,
  AfterViewInit,
  Input,
} from '@angular/core';
import { ChartDataSets, ChartOptions } from 'chart.js';
import { Label, Color, BaseChartDirective } from 'ng2-charts';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ExpreesServiceModelComponent } from './exprees-service-model/exprees-service-model.component';
import { ActivatedRoute } from '@angular/router';
import { DropDownItem } from '../1component/dropdown/dropdown.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  isLoading: Boolean = false;
  gradient: any;
  data: any = [];
  userDetail: any;
  revenue: any;
  debit: any;
  
  index: any = 1;
  startDate: any;
  endDate: any;
  searched: boolean = false;
  timer: any;
  searchString: any = '';
  
  taskChartMax: any = 0;
  credit: any;
  modelView: any;
  @ViewChild(BaseChartDirective, { static: true }) chart!: BaseChartDirective;
  @ViewChild('myCanvas') canvas!: ElementRef;
  count: any;
  @Input() todayDate: Date = new Date();

  fromValue: Date = new Date();
  fromMax!: Date;
  toValue: Date = new Date();
  daysInSlot!: number;

  constructor(
    private service: AppService,
    private matDialog: MatDialog,
    private _Activatedroute: ActivatedRoute
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.getData();

    this.modelView = this._Activatedroute.snapshot.paramMap.get('expressView');
    if (this.modelView) {
      this.openModel();
    }
    //this.createChart();
    this.myfunTask(7);
    this.myfunRevenue(7);
  }
  revenueLabels: string[] = [];
  taskLabels: string[] = [];
  public chartLabels: Label[] = [];
  public revenueChartData: ChartDataSets[] = [
    {
      data: [],
      label: 'Revenue',
      fill: true,
    },
  ];

  public taskChartData: ChartDataSets[] = [
    {
      data: [],
      label: 'Task',
      fill: true,
    },
  ];

  public revenueChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      yAxes: [
        {
          display: true,
          position: 'right',
          ticks: {
            fontSize: 14,
            padding: 0,
            fontColor: '#000',
            stepSize: 100,
            beginAtZero: true,
          },
        },
      ],
      xAxes: [
        {
          display: true,
          ticks: {
            fontSize: 14,
            padding: 0,
            fontColor: '#000',
            beginAtZero: true,
          },
        },
      ],
    },
  };

  public taskChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      yAxes: [
        {
          display: true,
          position: 'right',
          ticks: {
            fontSize: 14,
            padding: 0,
            fontColor: '#000',
            beginAtZero: true,
          },
        },
      ],
      xAxes: [
        {
          display: true,
          ticks: {
            fontSize: 14,
            padding: 0,
            fontColor: '#000',
            beginAtZero: true,
          },
        },
      ],
    },
  };

  public chartColors: Color[] = [
    {
      pointRadius: 3.5,
    },
  ];

  ngAfterViewInit(): void {
    const ctx = this.canvas.nativeElement.getContext('2d');

    const gradientFill = ctx.createLinearGradient(0, 100, 0, 190);
    gradientFill.addColorStop(0, 'rgba(250, 124, 89)');
    gradientFill.addColorStop(1, 'rgba(217, 217, 217)');

    this.chartColors = [
      {
        borderColor: 'rgba(250, 124, 89,1)',
        pointBackgroundColor: 'rgba(250, 124, 89)',
        backgroundColor: gradientFill,
        borderWidth: 1.8,
      },
    ];
  }
  public lineChartLegend = false;

  getData() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        startDate: this.startDate,
        endDate: this.endDate,
      }
      URL = `${API.domain + API.endPoint.fetchDashboardData}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.postMethodWithToken(param, URL, httpHeaders).then((data: any) => {
        this.data = data.result;
        data.result.revenue.forEach((element: any) => {
          if (element._id == 'Debit') {
            this.debit = element.totalAmount;
          } else {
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

  async dateChanged(type: string, event: any) {
    this.searched = false;
    this.searchString = '';
    clearTimeout(this.timer);
    if (type == 'start' && event.value != null) {
      this.startDate = new Date(event.value);
    } else if (type == 'end' && event.value != null) {
      this.endDate = new Date(event.value);
    }

    if (this.startDate != null && this.endDate != null) {
      this.getData();
    }
  }

  setDateNull() {
    this.startDate = null;
    this.endDate = null;
    this.searched = false;
    clearTimeout(this.timer);
    this.searchString = '';
  }
  clearDateRange() {
    if (this.endDate != null && this.startDate != null) {
      this.endDate = null;
      this.startDate = null;
      this.getData();
    }
    this.searched = false;
    clearTimeout(this.timer);
    this.searchString = '';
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
    dialogConfigAssgin.data = { value: this.count };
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

  myfunRevenue(val: any) {
    this.revenueLabels = [];
    this.revenueLabels.reverse();
    const end = new Date();
    const start = new Date(new Date().getTime());
    start.setDate(new Date().getDate() - val);
    this.fetchRevenue(start,end);
  }

  myfunTask(val: any) {
    this.taskLabels = [];
    this.taskLabels.reverse();
    const end = new Date();
    const start = new Date(new Date().getTime());
    start.setDate(new Date().getDate() - val);
    this.fetchTask(start,end);
  }

  fetchRevenue(start:any, end:any) {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        start:start,
        end:end
      };
      URL = `${API.domain + API.endPoint.fetchRevenueData}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          this.revenueChartData[0].data = [];
          this.revenueLabels = [];
          data['result'].forEach((element: any) => {
            let date = new Date(element._id);
            this.revenueLabels.push(date.toDateString().substring(4, 10));
            this.revenueChartData[0].data?.push(element.amount);
          });
          console.log(data['result'])
          console.log(this.revenueLabels, this.revenueChartData[0].data);

        });
    } catch (err) {
      console.log(err);
    }
  }

  fetchTask(start:any, end:any) {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        start:start,
        end:end
      };
      URL = `${API.domain + API.endPoint.fetchTaskData}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          this.taskChartData[0].data = [];
          this.taskLabels = [];
          data['result'].forEach((element: any) => {
            let date = new Date(element._id);
            this.taskLabels.push(date.toDateString().substring(4, 10));
            this.taskChartData[0].data?.push(element.count);
          });
          console.log(this.taskLabels)
         console.log(this.taskChartData[0].data);
        });
    } catch (err) {
      console.log(err);
    }
  }
}

