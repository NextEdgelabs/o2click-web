import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-services',
  templateUrl: './add-services.component.html',
  styleUrls: ['./add-services.component.scss']
})
export class AddServicesComponent implements OnInit {

  constructor(private service: AppService, private route: Router) { }

  ngOnInit(): void {
  }

  onSubmit(form: NgForm) {
    try {
      let param = form.value
      const URL = `${API.domain + API.endPoint.addService}`;
      this.service.postMethod(param, URL).then((data: any) => {
        form.reset();
        this.route.navigate(['/main/services'])
      });

    } catch (err) {
      console.log(err)
    }

  }
}
