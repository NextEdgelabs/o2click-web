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

  constructor(private service: AppService, private route: Router) { }

  ngOnInit(): void {
  }

  onSubmit(form: NgForm) {
    let param = form.value
    const URL = `${API.domain + API.endPoint.addEmployee}`;
    this.service.postMethod(param, URL).then((data: any) => {
      // console.log(data)
    });
    form.reset();
    this.route.navigate(['/main/employees'])
  }


}
