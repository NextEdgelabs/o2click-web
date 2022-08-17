import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.scss']
})
export class EmployeesListComponent implements OnInit {

  Employees: any = []
  constructor(private service: AppService) { }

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

}
