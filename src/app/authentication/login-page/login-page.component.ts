import { ThisReceiver } from '@angular/compiler';
import { Component, OnInit, Inject, Injector, Injectable } from '@angular/core';
import { NgForm } from '@angular/forms';
import { API } from '../../api';
import { ToastrService } from 'ngx-toastr';
import { AppService } from 'src/app/app.service';

import { Router } from '@angular/router';
import { param } from 'jquery';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent implements OnInit {
  windowRef: any;
  isSendOTPClicked: boolean = false;
  toggleOtp: boolean = false;
  lastActiveTime: any;
  isSendOTPLoading: boolean = false;
  constructor(
    private route: Router,
    private service: AppService,
    private toastrService: ToastrService
  ) {}

  // private get toastrService(): ToastrService {
  //   return this.injector.get(ToastrService);
  // }
  userDetail: any;
  ngOnInit(): void {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    if (this.userDetail == null) {
      this.route.navigate(['/auth/login']);
    } else {
      if (this.userDetail.lastActiveTime < new Date().getTime()) {
        this.route.navigate(['/main/dashboard', { expressView: true }]);
      } else {
        this.route.navigate(['/main/dashboard']);
      }
    }
  }

  onSubmit(form: NgForm) {
    this.isSendOTPLoading = true;
    try {
      let param = {
        mobileNo: form.value.mobileNo,
      };
      let URL = `${API.domain + API.endPoint.isMobileNoExist}`;
      this.service.postMethod(param, URL).then((data: any) => {
        if (data['success'] == true) {
          this.service.validUsersDetail = data.result;
          this.service.validUsersDetail['accessToken'] = data.accessToken;
          console.log(this.service.validUsersDetail);
          let time = new Date(this.service.validUsersDetail['lastActiveTime'])
          console.log(time)
          this.sendOtpToUser(param);
        } else {
          this.showErrorToaster('Not a valid Admin or Manager', 'Invalid User');
          this.isSendOTPLoading = false;
        }
      });
    } catch (err) {
      console.log(err);
      this.isSendOTPLoading = false;
      this.showErrorToaster(
        'Unable to login at this moment.Please try again',
        'Alert'
      );
    }
  }

  sendOtpToUser(param: any) {
    this.isSendOTPLoading = true;

    try {
      let URL = `${API.domain + API.endPoint.sendOTPtoUser}`;
      this.service.postMethod(param, URL).then((data: any) => {
        if (data['result']['type'] == 'success') {
          this.isSendOTPClicked = true;
          this.toggleOtp = true;
          this.isSendOTPLoading = false;

          // this.service.validUsersDetail['accessToken'] = data['accessToken'];
        } else {
          this.showWarningToaster(
            'Unable to login at this moment.Please try again',
            'Alert'
          );
          this.isSendOTPClicked = false;
          this.isSendOTPLoading = false;
        }
      });
    } catch (err) {
      console.log(err);
      this.isSendOTPClicked = false;
      this.isSendOTPLoading = false;
    }
  }

  verifyOtp(form: NgForm) {
    try {
      let param = {
        mobileNo: form.value.mobileNo,
        otp: form.value.otp,
      };
      let URL = `${API.domain + API.endPoint.verifyOtp}`;
      this.service.postMethod(param, URL).then((data: any) => {
        if (data['result']['type'] == 'success') {
          //console.log(this.service.validUsersDetail)
          if (this.service.validUsersDetail != null) {
            localStorage.setItem(
              'O2-click-WEB',
              JSON.stringify({
                userId: this.service.validUsersDetail['_id'],
                fullName: this.service.validUsersDetail['fullName'],
                phone: this.service.validUsersDetail['phone'],
                email: this.service.validUsersDetail['email'],
                role: this.service.validUsersDetail['employeeType'],
                accessToken: this.service.validUsersDetail['accessToken'],
                accessControlList:
                  this.service.validUsersDetail['accessControlList'],
                lastActiveTime: new Date(
                  this.service.validUsersDetail['lastActiveTime']
                ).getTime(),
              })
            );
            // this.service.sidebarOptions[0]['route'];

            // this.route.navigate([this.service.sidebarOptions[0]['route'],{ expressView: true }]);

            this.service.setSideBarState('/main/dashboard'.split('/'));

            // this.route.navigate(['/main/dashboard']);
            this.showSuccessToaster('Logged in successfully.', 'Success');
          } else {
            this.showErrorToaster('Incorret OTP', 'Alert');
          }
        } else {
          this.showWarningToaster('Incorret OTP', 'Alert');
        }
      });
    } catch (err) {
      console.log(err);
    }
  }

  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title,{
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title,{
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title,{
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
}
