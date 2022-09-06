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
  transactionDetails:any=[]
  constructor(private route: Router,private service: AppService) { }

  ngOnInit(): void {
    this.fetchdata();
  }

  fetchdata(){
    console.log("heloo")
    try {
      let URL = '';
  
      URL = `${API.domain + API.endPoint.fetchWithdrawalRequest}`;
  
      this.service.getMethod(URL).then((res: any) => {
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
