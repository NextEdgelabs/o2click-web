import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent implements OnInit {
  users:any=[];
  isLoading: boolean = true;
  Page = 1;
  constructor(private service: AppService,private route: Router) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata(){
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllUsers}`;

      this.service.getMethod(URL).then((data: any) => {
        this.users= data.result
        this.isLoading = false;
      });

    } catch (err) {
      console.log(err)
      this.isLoading = false;
    }
  }
  goTODetails(user:any){
    this.service.setUserData(user);
    this.route.navigate(['/main/users/users-details'])
  }

}
