import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-transaction-details',
  templateUrl: './transaction-details.component.html',
  styleUrls: ['./transaction-details.component.scss']
})
export class TransactionDetailsComponent implements OnInit {
  transactionID: any;
  transaction:any = []
  constructor(private _ActivatedRoute: ActivatedRoute, private service: AppService) { }

  ngOnInit(): void {
    this.transactionID = this._ActivatedRoute.snapshot.paramMap.get('id');
    this.fetchTransactionDetailsWithId();
  }

  fetchTransactionDetailsWithId() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchTransactionDetailsWithId + `/${this.transactionID}`}`;
      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.transaction = data['result']
        };
      })

    } catch (err) {

      console.log(err);
    }
  }
}

