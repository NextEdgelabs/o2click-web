import { HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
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
  isGetEmpLastLoginTimeLoading: boolean = true;
  paramOnUrl: any;
  routeName: any;
  urlData: any;
  constructor(
    private router: Router,
    public as: AppService,
    private routes: ActivatedRoute
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    this.routes.queryParamMap.subscribe((params) => {
      let allParam: any = { ...params.keys, ...params };
      this.paramOnUrl = allParam['params'];
    });
    console.log(this.paramOnUrl);
    console.log(window.location.href.split('/'));
    this.routeName = window.location.href.split('/')[3];
    console.log(this.routeName);

    this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationEnd) {
        /* Your code goes here on every router change */
        // console.log(ev);
        this.urlData = ev.url.split('/');
      }
    });
    this.as.setSideBarState(window.location.href.split('/'));
    // this.as.setSideBarState(window.location.href.split('/'));
  }

  ngOnInit(): void {
    if (this.userDetail == null) {
      if (this.routeName != 'privacy-policy') {
        this.isGetEmpLastLoginTimeLoading = false;
        this.router.navigate(['/auth/login']);
      }
    } else {
      if (this.routeName == 'privacy-policy') {
        this.isGetEmpLastLoginTimeLoading = false;
      } else {
        this.fetchEmployeelastLoginTime(this.userDetail['phone']);
      }
    }
  }
  async fetchEmployeelastLoginTime(phone: any) {
    this.isGetEmpLastLoginTimeLoading = true;
    let urlPath = window.location.href.split('/');
    try {
      let param = {
        mobileNo: phone,
      };
      let URL = `${API.domain + API.endPoint.checkAndUpdateLastActiveTime}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      await this.as
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success'] == true) {
            this.lastActiveTime = data.result['lastActiveTime'];
            console.log(
              new Date(this.lastActiveTime).getHours() +
                '<' +
                new Date().getHours()
            );
            if (
              new Date(this.lastActiveTime).getHours() < new Date().getHours()
            ) {
              this.router.navigate([
                '/' + urlPath[3] + '/' + urlPath[4],
                { expressView: true },
              ]);
            } else {
              let route = '';
              
              if (urlPath[5].split(';')[1].split('=')[0] == 'id') {
                if(urlPath[5].split(';')[2].split('=')[0] == 'tab'){
                  this.router.navigate([
                    route.split(';')[0],
                    { id: urlPath[5].split(';')[1].split('=')[1] },
                    {tab: urlPath[5].split(';')[2].split('=')[1]}
                  ]);
                }
                else{
                  for (let i = 3; i < urlPath.length; i++) {
                    route += '/' + urlPath[i];
                  }
                  this.router.navigate([
                    route.split(';')[0],
                    { id: urlPath[5].split(';')[1].split('=')[1] },
                  ]);
                }
              } else {
                for (let i = 3; i < urlPath.length; i++) {
                  route += '/' + urlPath[i];
                }
                this.router.navigate([route]);
              }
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
