import { Component, OnInit } from '@angular/core';
import { ChartDataset, ChartType } from 'chart.js';
import { AppService } from '../../../app.service';
import { API } from '../../../api'
import { Router } from '@angular/router';

@Component({
  selector: 'app-work-order-list',
  templateUrl: './work-order-list.component.html',
  styleUrls: ['./work-order-list.component.scss']
})
export class WorkOrderListComponent implements OnInit {

  
  workOrder:any;

  constructor(private service: AppService , private route:Router) { }


  lineChartData: ChartDataset[] = [
    { data: [85, 72, 78, 75, 77, 75], label: 'Crude oil prices' },
  ];
  lineChartLabels = ['January', 'February', 'March', 'April', 'May', 'June'];
  lineChartOptions = {
    responsive: true,
  };
  lineChartColors = [
    {
      borderColor: 'black',
      backgroundColor: 'rgba(255,255,0,0.28)',
    },
  ];
  lineChartLegend = true;
  lineChartPlugins = [];
  lineChartType: ChartType = 'line';


  ngOnInit(): void {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllRequest}`;

      this.service.getMethod(URL).then((data: any) => {
        console.log(data)
        this.workOrder=data.result
      });

    } catch (err) {
      console.log(err)
    }
  }

  goToDetails(data:any){
    console.log(data);
    this.route.navigate(['/main/workorders/order-details'])
    this.service.setData(data)
  }


}
