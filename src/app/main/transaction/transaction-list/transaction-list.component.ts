import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.scss'],
})
export class TransactionListComponent implements OnInit {
  transactionDetails: any = [];
  transactionID: any = [];
  isLoading: Boolean = false;
  userDetails:any;

  constructor(private service: AppService, private route: Router) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchTransaction();
  }

  fetchTransaction() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllTransaction}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL,httpHeaders).then((res: any) => {
        if (res['success']) {
          this.transactionDetails = res['result'];
          this.isLoading = false;
          res['result'].forEach((element: { [x: string]: string }) => {
            this.transactionID = element['_id'].substring(17);
            element['transactionID'] = this.transactionID;
            //console.log(element)
          });
        }
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  goToDetails(data: any) {
    this.route.navigate(['main/transaction/transaction-details', { id: data }]);
  }
}
