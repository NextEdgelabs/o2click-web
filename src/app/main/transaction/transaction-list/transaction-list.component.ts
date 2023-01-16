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
  transactionID: any = [];
  isLoading: Boolean = false;
  userDetails: any;
  
  filterObject: any;
  data:any;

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
          this.filterObject = res['param'];
          if(res['transactionDetails']['length'] == 0){
            this.data=false;
          }else{
            this.data=true;
          }
          this.transactionDetails = res['transactionDetails'];
          this.transactionDetails.forEach(
            (element: { [x: string]: string }) => {
              this.transactionID = element['_id'].substring(17);
              element['transactionID'] = this.transactionID;
            }
          );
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
            this.transactionDetails = res['result'];
            this.isLoading = false;
            if(res['result'].length == 0){
              this.data = false;
            }else{
              this.data =true;
            }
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
