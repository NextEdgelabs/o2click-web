import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.scss']
})
export class EmployeesListComponent implements OnInit {

  Employees: any = []
  constructor(private service: AppService, private route :Router) { }

  ngOnInit(): void {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;

      this.service.postMethod({ managers: true }, URL).then((data: any) => {
        console.log(data)
        this.Employees = data.result
      });

    } catch (err) {
      console.log(err)
    }
  }

  goToDetails(data: any){
    this.route.navigate(['main/employees/employees-details', { id: data._id }])
  }

}
