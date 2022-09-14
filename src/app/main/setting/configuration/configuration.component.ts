import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss'],
})
export class ConfigurationComponent implements OnInit {
  razorpay: any = [];
  tax: any = [];
  information: any = [];
  isUpdateClicked: Boolean = false;
  updateNotClicked: Boolean = true;
  userDetails: any;
  constructor(private service: AppService) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchConfig();
  }
  fetchConfig() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchConfig}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.information = data['result'];
          this.information.forEach((element: { [x: string]: string }) => {
            if (element['type'] == 'Razorpay') {
              this.razorpay.push(element);
            } else {
              this.tax.push(element);
            }
            console.log(this.razorpay);
            console.log(this.tax);
          });
        }
      });
    } catch (err) {
      console.log(err);
    }
  }
  update() {
    this.isUpdateClicked = true;
    this.updateNotClicked = false;
  }
  cancel() {
    this.isUpdateClicked = false;
    this.updateNotClicked = true;
  }
  onSubmit(form: NgForm) {
    try {
      let URL = '';
      let param = {
        razorpay_id: this.razorpay[0]['_id'],
        tax_id: this.tax[0]['_id'],
        tax: parseInt(form.value.gst),
        id: form.value.id,
      };
      URL = `${API.domain + API.endPoint.updateConfig}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            console.log(data);
            this.cancel();
          }
        });
    } catch (err) {
      console.log(err);
    }
  }
}
