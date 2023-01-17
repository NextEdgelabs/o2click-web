import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { TransactionFilterComponent } from '../transaction-filter/transaction-filter.component';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.scss'],
})
export class TransactionListComponent implements OnInit {
  Page = 1;
  transactionDetails: any = [];
  listOfTransaction: any = [];
  listOfTransactionToDisplay: any = [];
  searchString: any = '';
  transactionID: any = [];
  isLoading: Boolean = false;
  userDetails: any;

  filterObject: any;
  data: any;

  constructor(
    private service: AppService,
    private route: Router,
    private matDialog: MatDialog
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchTransaction();
  }
  opneFilterModel() {
    const dialogConfigAssgin = new MatDialogConfig();
    dialogConfigAssgin.data = { filterObject: this.filterObject };
    dialogConfigAssgin.width = '60vw';
    dialogConfigAssgin.height = '70vh';
    dialogConfigAssgin.panelClass = 'custom-filter-container';
    let dialogRefedit = this.matDialog.open(
      TransactionFilterComponent,
      dialogConfigAssgin
    );
    dialogRefedit.updatePosition(dialogConfigAssgin.position);
    dialogRefedit.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRefedit.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          this.listOfTransactionToDisplay = [];
          this.filterObject = res['param'];
          if (res['transactionDetails']['length'] == 0) {
            this.data = false;
          } else {
            this.data = true;
          }
          this.listOfTransaction = res['transactionDetails'];
          console.log(this.listOfTransaction)
          this.listOfTransaction.forEach((element: { [x: string]: string }) => {
            this.transactionID = element['_id'].substring(17);
            element['transactionID'] = this.transactionID;
          });
          this.listOfTransactionToDisplay = this.listOfTransaction;
        }
      }
    );
  }

  fetchTransaction() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchAllTransaction}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken({}, URL, httpHeaders)
        .then((res: any) => {
          if (res['success']) {
            this.listOfTransaction = res['result'];
            this.isLoading = false;
            if (res['result'].length == 0) {
              this.data = false;
            } else {
              this.data = true;
            }
            res['result'].forEach((element: { [x: string]: string }) => {
              this.transactionID = element['_id'].substring(17);
              element['transactionID'] = this.transactionID;
              //console.log(element)
            });
            this.listOfTransactionToDisplay = this.listOfTransaction;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  async searchUser(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfTransactionToDisplay = [...this.listOfTransaction];
    if (this.searchString != '') {
      this.listOfTransactionToDisplay.forEach((transa: any) => {
        if (
          // String(transa['service']['name'])
          //   .toLowerCase()
          //   .includes(String(this.searchString).toLowerCase()) ||
          String(transa['customer']['fullName'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['updatedAt'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['transactionStatus'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['totalAmount'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase())
        ) {
          tempList.push(transa);
        }
      });
      this.listOfTransactionToDisplay = [...tempList];
    } else {
      this.listOfTransactionToDisplay = [...this.listOfTransaction];
    }
  }

  goToDetails(data: any) {
    this.route.navigate(['main/transaction/transaction-details', { id: data }]);
  }
}
