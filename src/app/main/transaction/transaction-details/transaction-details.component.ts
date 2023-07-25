import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-transaction-details',
  templateUrl: './transaction-details.component.html',
  styleUrls: ['./transaction-details.component.scss'],
})
export class TransactionDetailsComponent implements OnInit {
  transactionID: any;
  transaction: any = [];
  userDetails: any;
  constructor(
    private _ActivatedRoute: ActivatedRoute,
    private service: AppService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.transactionID = this._ActivatedRoute.snapshot.paramMap.get('id');
    this.fetchTransactionDetailsWithId();
  }

  backHandler(){
    this.route.navigate(['/main/transaction'])
  }

  goToUser(id: any) {
    this.route.navigate(['/main/users/users-details', { id: id }]);
  }

  goToEmployee(id: any) {
    this.route.navigate(['/main/employees/employees-details', { id: id }]);
  }

  fetchTransactionDetailsWithId() {
    try {
      let URL = '';
      URL = `${
        API.domain +
        API.endPoint.fetchTransactionDetailsWithId +
        `/${this.transactionID}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.transaction = data['result'];
        }
      });
    } catch (err) {
      console.log(err);
    }
  }
}
