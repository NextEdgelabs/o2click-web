import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-setting-cashback',
  templateUrl: './setting-cashback.component.html',
  styleUrls: ['./setting-cashback.component.scss'],
})
export class SettingCashbackComponent implements OnInit {
  isEditClicked: Boolean = false;
  info: any = [];
  isLoading: Boolean = false;
  isEditCashBackLoading: Boolean = false;
  id: any;
  value: any;
  checked: any;
  CashbackPerOrder: any;
  userDetails: any;
  constructor(
    private service: AppService,
    private toastrService: ToastrService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchCashBackDetails();
  }
  editClick() {
    this.isEditClicked = true;
  }
  cancel() {
    this.isEditClicked = false;
    this.fetchCashBackDetails();
  }

  fetchCashBackDetails() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchCashbackInfo}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.info = data['result'][0].value;
          this.checked =
            data['result'][0]['value']['amountPerOrder']['isPercent'];
          this.id = data['result'][0]['_id'];
          console.log(this.checked);
          this.CashbackPerOrder = data['result'][0].value.amountPerOrder.value;
        }
        console.log(this.CashbackPerOrder);
      });
    } catch (err) {
      console.log(err);
    }
  }

  onChange(event: any) {
    this.value = event.target.id;
    console.log(event.target.id);
  }

  onApply(form: NgForm) {
    this.isEditCashBackLoading = true
    var isPercent, cashBack;
    console.log(form.value);
    if (this.value == null) {
      isPercent = this.info.amountPerOrder.isPercent;

      if (form.value.cashbackAmount) {
        cashBack = form.value.cashbackAmount;
      } else if (form.value.cashbackPercent) {
        cashBack = form.value.cashbackPercent;
      } else {
        cashBack = this.CashbackPerOrder;
      }
    } else if (this.value != null) {
      if (this.value == 'amount') {
        isPercent = false;
        cashBack = form.value.cashbackAmount;
      } else {
        isPercent = true;
        cashBack = form.value.cashbackPercent;
      }
    }
    try {
      let URL = '';
      let param = {
        id: this.id,
        cashBack: cashBack,
        orderCount: form.value.orderCount,
        withinMonths: parseInt(form.value.withinMonths),
        isPercent: isPercent,
      };

      URL = `${API.domain + API.endPoint.updateCashbackInfo}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.fetchCashBackDetails();
            this.isEditClicked = false;
            this.isEditCashBackLoading = false;
            this.showSuccessToaster(
              'Casback details edited successfully',
              'Success'
            );
            console.log(data);
          } else {
            this.isEditCashBackLoading = false;
            this.showWarningToaster(
              'Unable to edit Casback details',
              'Warning'
            );
          }
        });
    } catch (err) {
      this.isEditCashBackLoading = false;
      this.showWarningToaster('Unable to edit Casback details', 'Warning');
      console.log(err);
    }
  }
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
