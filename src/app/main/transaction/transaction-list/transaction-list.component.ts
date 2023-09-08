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
  count = 50;
  transactionDetails: any = [];
  listOfTransaction: any = [];
  listOfTransactionToDisplay: any = [];
  searchString: any = '';
  transactionID: any = [];
  isLoading: Boolean = false;
  userDetails: any;

  limit = 100;
  skip = 0;
  isLoadingExtraData: boolean = false;

  filterObject: any;
  data: any;

  constructor(
    public service: AppService,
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
    dialogConfigAssgin.data = { filterObject: this.service.filterObject };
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
          if (res['clear'] != null && res['clear'] != undefined) {
            this.service.filterObject = null;
            this.fetchTransaction();
          } else {
            this.service.filterObject = res['param'];
            this.fetchTransaction();
          }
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
        .postMethodWithToken(
          {
            filterObject: this.service.filterObject,
            limit: this.limit,
            skip: this.skip,
          },
          URL,
          httpHeaders
        )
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
          this.isLoading = false;
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  fetchExtraListData(load: boolean) {
    this.isLoadingExtraData = load;
    try {
      let param = {
        limit: this.limit,
        filterObject: this.service.filterObject,
        skip: this.skip,
      };
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchAllTransaction}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            data['result'].forEach((corporate: any) => {
              this.transactionID = corporate['_id'].substring(17);
              corporate['transactionID'] = this.transactionID;
              this.listOfTransaction.push(corporate);
            });
            this.listOfTransactionToDisplay = [...this.listOfTransaction];
          }
          this.isLoadingExtraData = false;
        });
    } catch (err) {
      this.isLoadingExtraData = false;
      console.log(err);
    }
  }
  pageChanged(event: any) {
    this.Page = event;
    console.log(event);

    if (this.Page * this.count >= this.listOfTransaction.length - this.count * 3) {
      this.skip = this.skip + this.limit;
      if (!this.isLoadingExtraData) this.fetchExtraListData(false);
    } else if (this.Page * this.count >= this.listOfTransaction.length) {
      this.skip = this.skip + this.limit;
      this.fetchExtraListData(true);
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
