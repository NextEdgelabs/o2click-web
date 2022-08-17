import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-services-edit-details',
  templateUrl: './services-edit-details.component.html',
  styleUrls: ['./services-edit-details.component.scss']
})
export class ServicesEditDetailsComponent implements OnInit {
  services :any

  constructor(private service: AppService,private route:Router) { }

  ngOnInit(): void {
    this.services=this.service.getServiceDetailsData();
    if (this.services == null) {
     this.route.navigate(['main/services'])
   }
  }

  onSubmit(form:NgForm){
    let data = form.value;
    let param = {
      _id: this.services._id,
      name: data.name,
      price : {
       normal : data.normal,
       express : data.express
      }, 
      createdAt: data.createdAt,
      description: data.description,
    }
    console.log(param)
    const URL = `${API.domain + API.endPoint.updateService}`;
    this.service.postMethod(param, URL).then((data: any) => {
       if(data['success']){
        this.route.navigate(['/main/services'])
       }
    });
    form.reset();

  }

}
