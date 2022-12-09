import { HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { API } from './api';
import { AppService } from './app.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'o2-click-web';
  userDetail: any;
  lastActiveTime: any;
  isGetEmpLastLoginTimeLoading: boolean = false;

  constructor(private router: Router, public as: AppService) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);

    // this.as.setSideBarState(window.location.href.split('/'));
  }

  ngOnInit(): void {
    if (this.userDetail == null) {
      // this.router.navigate(['/auth/login']);
    } else {
      this.fetchEmployeelastLoginTime(this.userDetail['phone']);
      
    }
  }
  async fetchEmployeelastLoginTime(phone: any) {
    this.isGetEmpLastLoginTimeLoading = true;
    try {
      let param = {
        mobileNo: phone,
      };
      let URL = `${API.domain + API.endPoint.checkAndUpdateLastActiveTime}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      await this.as.postMethodWithToken(param, URL,httpHeaders).then((data: any) => {
        if (data['success'] == true) {
          this.lastActiveTime = data.result['lastActiveTime'];
          console.log(new Date(this.lastActiveTime).getHours()  +"<" + new Date().getHours())
          if (new Date(this.lastActiveTime).getHours() < new Date().getHours()) {
            this.router.navigate(['/main/dashboard', { expressView: true }]);
          } else {
            this.router.navigate(['/main/dashboard']);
          }
          this.isGetEmpLastLoginTimeLoading = false;

        } else {
          this.isGetEmpLastLoginTimeLoading = false;
        }
      });
    } catch (err) {
      console.log(err);
      this.isGetEmpLastLoginTimeLoading = false;
    }
  }
}
