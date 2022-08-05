import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services-list',
  templateUrl: './services-list.component.html',
  styleUrls: ['./services-list.component.scss']
})
export class ServicesListComponent implements OnInit {
  services:any
  constructor(private service: AppService,private route: Router) { }

  ngOnInit(): void {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllServices}`;

      this.service.getMethod(URL).then((data: any) => {
        console.log(data)
        this.services= data.result
      });

    } catch (err) {
      console.log(err)
    }
  }
  goToDetails(service:any){
    this.service.setServiceDetailsData(service);
    this.route.navigate(['/main/services/services-details'])
  }

}
