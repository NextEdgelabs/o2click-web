import { Component, OnInit } from '@angular/core';
import { ChartDataset, ChartType } from 'chart.js';
import { AppService } from '../../app.service';
import { API } from '../../api'
import { WorkOrder } from './work-order';
import { Router } from '@angular/router';




@Component({
  selector: 'app-work-order',
  templateUrl: './work-order.component.html',
  styleUrls: ['./work-order.component.scss']
})
export class WorkOrderComponent implements OnInit {

  constructor(){}
  
  ngOnInit(){
    
  }
}
