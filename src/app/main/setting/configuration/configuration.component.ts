import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss'],
})
export class ConfigurationComponent implements OnInit {
  razorpay: any;
  isLoading: boolean = false;
  isEditConfigLoading: boolean = false;
  tax: any;
  checked: any;
  // isEditClicked: Boolean = false;
  value: any;
  employeeCutId: any;
  // employeeCut: any = [];
  information: any = [];
  isUpdateClicked: Boolean = false;
  // updateNotClicked: Boolean = true;
  userDetails: any;
  employeeCutInfo: any;
  constructor(
    private service: AppService,
    private toastrService: ToastrService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchConfig();
    this.fetchEmployeeCut();
  }
  fetchConfig() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchConfig}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.isLoading = false;
          this.information = data['result'];
          this.information.forEach((element: { [x: string]: string }) => {
            if (element['type'] == 'Razorpay') {
              this.razorpay = element;
            }
            // else if(element['type'] == 'EmployeeCut'){
            //   this.employeeCut.push(element);
            //   this.checked = this.employeeCut[0]['value']['isPercent'];
            //   console.log(this.checked);
            // }
            else {
              this.tax = element;
            }
          });
          console.log(this.tax);
        }
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  onChange(event: any) {
    this.value = event.target.id;
    console.log(event.target.id);
  }

  fetchEmployeeCut() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchEmployeeCutInfo}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.employeeCutInfo = data['result'][0];
          this.employeeCutId = data['result'][0]['_id'];
          console.log(this.employeeCutInfo);
          this.isLoading = false;
          this.checked = data['result'][0]['value']['isPercent'];
        }
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  update() {
    this.isUpdateClicked = true;
  }
  cancel() {
    this.isUpdateClicked = false;
    this.fetchConfig();
    this.fetchEmployeeCut();
  }

  onSubmit(form: NgForm) {
    this.isEditConfigLoading = true;
    var isPercent, cut;
    console.log(form.value);
    if (this.value == null) {
      isPercent = this.employeeCutInfo.value.isPercent;

      if (form.value.cashbackAmount != this.employeeCutInfo.value.cut) {
        cut = form.value.cashbackAmount;
      } else if (form.value.cashbackPercent != this.employeeCutInfo.value.cut) {
        cut = form.value.cashbackPercent;
      } else {
        cut = this.employeeCutInfo.value.cut;
      }
    } else if (this.value != null) {
      if (this.value == 'amount') {
        isPercent = false;
        cut = form.value.cashbackAmount;
      } else {
        isPercent = true;
        cut = form.value.cashbackPercent;
      }
    }

    try {
      let URL = '';
      let param = {
        razorpay_id: this.razorpay['_id'],
        tax_id: this.tax['_id'],
        tax: parseInt(form.value.gst),
        id: form.value.id,
        employeeCut_id: this.employeeCutId,
        // employeeCut: parseInt(form.value.cut),
        employeeCut: parseInt(cut),
        isPercent: isPercent,
      };
      URL = `${API.domain + API.endPoint.updateConfig}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.fetchConfig();
            this.isEditConfigLoading = false;
            this.showSuccessToaster(
              'Configuration edited successfully',
              'Success'
            );
            this.fetchEmployeeCut();
            this.cancel();
          } else {
            this.isEditConfigLoading = false;
            this.showWarningToaster('Unable to edit configuration', 'Warning');
          }
        });
    } catch (err) {
      this.showWarningToaster('Unable to edit configuration', 'Warning');
      this.isEditConfigLoading = false;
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
