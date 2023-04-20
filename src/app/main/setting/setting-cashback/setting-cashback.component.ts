import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  NgForm,
  Validators,
} from '@angular/forms';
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
  editCashback: FormGroup;
  submitted: boolean = false;
  constructor(
    private service: AppService,
    private toastrService: ToastrService,
    private formBuilder: FormBuilder
  ) {
    this.editCashback = this.formBuilder.group({
      orderCount: new FormControl(null, [Validators.required]),
      withinMonths: new FormControl('', [Validators.required]),
      cashbackPercent: new FormControl('', [Validators.required]),
      cashbackAmount: new FormControl('', [Validators.required]),
    });
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchCashBackDetails();
  }
  get f() {
    return this.editCashback.controls;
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
          this.editCashback.get('orderCount')?.setValue(this.info.orderCount);
          this.editCashback
            .get('withinMonths')
            ?.setValue(this.info.withinMonths);
          this.checked =
            data['result'][0]['value']['amountPerOrder']['isPercent'];
          this.id = data['result'][0]['_id'];
          console.log(this.checked);
          this.CashbackPerOrder = data['result'][0].value.amountPerOrder.value;
          this.editCashback
            .get('cashbackPercent')
            ?.setValue(this.CashbackPerOrder);
          this.editCashback
            .get('cashbackAmount')
            ?.setValue(this.CashbackPerOrder);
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

  onSubmit() {
    this.isEditCashBackLoading = true;
    this.submitted = true;
    if (this.editCashback.invalid) {
      this.isEditCashBackLoading = false;
      return;
    }
    var isPercent, cashBack;
    if (this.value == null) {
      isPercent = this.info.amountPerOrder.isPercent;

      if (this.editCashback.get('cashbackAmount')?.value) {
        cashBack = this.editCashback.get('cashbackAmount')?.value;
      } else if (this.editCashback.get('cashbackPercent')?.value) {
        cashBack = this.editCashback.get('cashbackPercent')?.value;
      } else {
        cashBack = this.CashbackPerOrder;
      }
    } else if (this.value != null) {
      if (this.value == 'amount') {
        isPercent = false;
        cashBack =  this.editCashback.get('cashbackAmount')?.value
      } else {
        isPercent = true;
        cashBack = this.editCashback.get('cashbackPercent')?.value;
      }
    }
    try {
      let URL = '';
      let param = {
        id: this.id,
        cashBack: cashBack,
        orderCount: this.editCashback.get('orderCount')?.value,
        withinMonths: parseInt(this.editCashback.get('withinMonths')?.value),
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
