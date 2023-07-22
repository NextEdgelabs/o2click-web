import {
  Component,
  EventEmitter,
  Inject,
  OnInit,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NgForm } from '@angular/forms';
import { AppService } from 'src/app/app.service';
import { HttpHeaders } from '@angular/common/http';
import { API } from 'src/app/api';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-transaction-filter',
  templateUrl: './transaction-filter.component.html',
  styleUrls: ['./transaction-filter.component.scss'],
  encapsulation: ViewEncapsulation.Emulated,
})
export class TransactionFilterComponent implements OnInit {
  isLoading: Boolean = false;
  isApplyFilterLoading: Boolean = false;
  userDetails: any;
  services: any = [];
  filterData: any = {};
  transactionDetails = [];
  transactionID: any;
  task: any = {
    color: 'warn',
  };

  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(
    public dialogRef: MatDialogRef<TransactionFilterComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastrService: ToastrService,
    private service: AppService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.getSerivcesData();
    this.filterData = this.data.filterObject;
    console.log(this.filterData);
  }

  change(event: any) {
    console.log(event);
  }

  clearSingleFilter(item: any, form: any) {
    switch (item) {
      case 'fromTo':
        form.controls.fromOrTo.reset();
        break;
      case 'TransactionStatus':
        form.controls.TransactionStatus.reset();
        break;
      case 'amountStatus':
        form.controls.amountStatus.reset();
        break;
      case 'service':
        form.controls.service.reset();
        break;
      case 'amountRange':
        form.controls.amountRange.reset();
        break;
      case 'date':
        form.controls.date.reset();
        break;

      default:
        break;
    }
  }

  // clearFilter() {
  //   this.filterData = {};
  //   this.isLoading = true;
  //   try {
  //     let URL = '';
  //     let param = {};
  //     URL = `${API.domain + API.endPoint.fetchAllTransaction}`;
  //     const httpHeaders = new HttpHeaders({
  //       Authorization: `Bearer ${this.userDetails['accessToken']}`,
  //     });
  //     this.service
  //       .postMethodWithToken(param, URL, httpHeaders)
  //       .then((res: any) => {
  //         if (res['success']) {
  //           this.transactionDetails = res['result'];
  //           this.isLoading = false;
  //           res['result'].forEach((element: { [x: string]: string }) => {
  //             this.transactionID = element['_id'].substring(17);
  //             element['transactionID'] = this.transactionID;
  //             //console.log(element)
  //           });
  //           this.dialogRef.close();
  //           this.closeActivityAtDialog.emit({
  //             transactionDetails: this.transactionDetails,
  //             param: param,
  //           });
  //         }
  //       });
  //   } catch (err) {
  //     this.isLoading = false;
  //     console.log(err);
  //   }
  // }

  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }

  onSubmit(form: NgForm) {
    this.isApplyFilterLoading = true;
    try {
      let param: any = {};

      if (form.value.fromOrTo != null && form.value.fromOrTo != undefined) {
        param['fromOrTo'] = form.value.fromOrTo;
      }
      if (
        form.value.TransactionStatus != null &&
        form.value.TransactionStatus != undefined
      ) {
        param['TransactionStatus'] = form.value.TransactionStatus;
      }
      if (
        form.value.amountStatus != null &&
        form.value.amountStatus != undefined
      ) {
        param['amountStatus'] = form.value.amountStatus;
      }
      if (form.value.service != null && form.value.service != undefined) {
        param['service_id'] = form.value.service;
      }
      if (
        form.value.amountRange != null &&
        form.value.amountRange != undefined
      ) {
        param['amountRange'] = form.value.amountRange;
      }
      if (form.value.today != null && form.value.today != undefined) {
        param['today'] = form.value.today;
      }
      if (form.value.date != null && form.value.date != undefined) {
        param['date'] = form.value.date;
      }
      console.log(param);
      this.dialogRef.close();
      this.closeActivityAtDialog.emit({ param: param });
      this.isApplyFilterLoading = false;
    } catch (err) {
      this.isApplyFilterLoading = false;
      console.log(err);
    }
  }

  clearFilter() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit({ clear: true });
  }

  getSerivcesData() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchServiceforEmployee}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.services = data.result;
        }
      });
    } catch (err) {
      this.services = [];
      console.log(err);
    }
  }

  // onSubmit(form: NgForm) {
  //   this.isApplyFilterLoading = true;
  //   try {
  //     let URL = '';
  //     let param = {
  //       fromOrTo: form.value.fromOrTo,
  //       TransactionStatus: form.value.TransactionStatus,
  //       amountStatus: form.value.amountStatus,
  //       service_id: form.value.service,
  //       amountRange: form.value.amountRange,
  //       today: form.value.today,
  //       date: form.value.date,
  //     };
  //     URL = `${API.domain + API.endPoint.fetchAllTransaction}`;
  //     const httpHeaders = new HttpHeaders({
  //       Authorization: `Bearer ${this.userDetails['accessToken']}`,
  //     });
  //     this.service
  //       .postMethodWithToken(param, URL, httpHeaders)
  //       .then((res: any) => {
  //         if (res['success']) {
  //           this.transactionDetails = res['result'];
  //           this.isApplyFilterLoading = false;
  //           res['result'].forEach((element: { [x: string]: string }) => {
  //             this.transactionID = element['_id'].substring(17);
  //             element['transactionID'] = this.transactionID;
  //             //console.log(element)
  //           });
  //           this.showSuccessToaster(
  //             'Filtered transaction successfully',
  //             'Success'
  //           );
  //           this.dialogRef.close();
  //           this.closeActivityAtDialog.emit({
  //             transactionDetails: this.transactionDetails,
  //             param: param,
  //           });
  //         }
  //       });
  //   } catch (err) {
  //     this.isApplyFilterLoading = false;
  //     this.showWarningToaster('Unable to filter transaction', 'Warning');
  //     console.log(err);
  //   }
  // }

  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
