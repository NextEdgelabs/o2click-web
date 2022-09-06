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

  Employees: any = [];
  isLoading:Boolean = false;
  userDetail:any;
  constructor(private service: AppService, private route :Router) { 
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.isLoading=true;
    try {
      let URL = '';
      var param ;
      if(this.userDetail['role'] == 'Admin'){
        param = {
          managers : true
        }
      }
      else{
        param = {
          managers : false
        }
      }
      URL = `${API.domain + API.endPoint.fetchAllEmployees}`;

      this.service.postMethod(param, URL).then((data: any) => {
        console.log(data)
        this.Employees = data.result
        this.isLoading=false;
      });

    } catch (err) {
      this.isLoading=false;
      console.log(err)
    }
  }

  goToDetails(data: any){
    this.route.navigate(['main/employees/employees-details', { id: data._id }])
  }

}
