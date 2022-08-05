import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services-details',
  templateUrl: './services-details.component.html',
  styleUrls: ['./services-details.component.scss']
})
export class ServicesDetailsComponent implements OnInit {
  services:any
  constructor(private service: AppService,private route:Router) { }

  ngOnInit(): void {

    this.services=this.service.getServiceDetailsData();
     if (this.services == null) {
      this.route.navigate(['main/services'])
    }
  }

}
