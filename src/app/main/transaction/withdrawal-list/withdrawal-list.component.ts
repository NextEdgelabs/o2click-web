import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-withdrawal-list',
  templateUrl: './withdrawal-list.component.html',
  styleUrls: ['./withdrawal-list.component.scss']
})
export class WithdrawalListComponent implements OnInit {
  transactionDetails:any=[];
  isLoading:boolean =false;
  Page= 1;
  userDetails: any;
  constructor(private route: Router,private service: AppService) { 
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchdata();
  }

  fetchdata(){
    try {
      let URL = '';
  
      URL = `${API.domain + API.endPoint.fetchWithdrawalRequest}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL,httpHeaders).then((res: any) => {
        if (res['success']) {
          this.transactionDetails = res['result']
        }
      });
  
    } catch (err) {
      console.log(err)
    }
  
  }

  goSend(id:any){
    this.route.navigate(['main/transaction/withdrawal-details',{ id: id } ])
  }
}
