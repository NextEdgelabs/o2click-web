import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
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
  id :any ;
  value: any;
  checked:any;
  CashbackPerOrder: any;
  constructor(private service: AppService) {}

  ngOnInit(): void {
    this.fetchCashBackDetails();
  }
  editClick() {
    this.isEditClicked = true;
  }
  cancel() {
    this.isEditClicked = false;
  }

  fetchCashBackDetails() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchCashbackInfo}`;
      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.info = data['result'][0].value;
          this.checked = data['result'][0]['value']['amountPerOrder']['isPercent']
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
    var isPercent, cashBack;
    console.log(form.value);
    if (this.value == null) {
      isPercent = this.info.amountPerOrder.isPercent;
      cashBack = this.CashbackPerOrder;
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
        isPercent: isPercent,
      };
      URL = `${API.domain + API.endPoint.updateCashbackInfo}`;

      this.service.postMethod(param, URL).then((data: any) => {
        if (data['success']) {
          this.fetchCashBackDetails()
          this.isEditClicked = false;
          console.log(data);
        }
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
