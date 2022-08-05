import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-employees',
  templateUrl: './add-employees.component.html',
  styleUrls: ['./add-employees.component.scss']
})
export class AddEmployeesComponent implements OnInit {
  isManager: Boolean = false;
  services: any = []
  constructor(private service: AppService, private route: Router) { }

  ngOnInit(): void {
    this.getSerivcesData();
  }


  getSerivcesData() {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllServices}`;

      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.services = data.result
        }
      });

    } catch (err) {
      this.services = [];
      console.log(err)
    }
  }

  onSubmit(form: NgForm) {
    try {
      let URL = '';
      let param = form.value;
      URL = `${API.domain + API.endPoint.addEmployee}`;

      this.service.postMethod(param, URL).then((data: any) => {
        // console.log(data)
        form.reset();
        this.route.navigate(['/main/employees']);
      });

    } catch (err) {
      console.log(err)
    }

  }

  selected(data: any) {
    if (data == 'Manager') {
      this.isManager = true;
    }
    else {
      this.isManager = false;
    }
  }

}
