import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { data } from 'jquery';
import { API } from './api';

export const firebaseConfig = {
  apiKey: 'AIzaSyBa08SXQh6cIpz6NLUq0iOLjaG76ESLXJA',
  authDomain: 'tg-app-a95b2.firebaseapp.com',
  projectId: 'tg-app-a95b2',
  storageBucket: 'tg-app-a95b2.appspot.com',
  messagingSenderId: '102018769671',
  appId: '1:102018769671:web:a95bb3efdf326e8826dba2',
  measurementId: 'G-2L4SGFS6YM',
};

@Injectable({
  providedIn: 'root',
})
export class AppService {
  userDetail: any;
  userInfo: any;

  validUsersDetail: any;
  usersDetailForSignUp: any;
  information: any;
  serviceDetailsData: any;
  userDetailData: any;

  constructor(
    private _httpClient: HttpClient,
    public routes: ActivatedRoute,
    private router: Router
  ) {
    // this.sideBar();
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    // this.sideBar() ;
  }
  get windowRef() {
    return window;
  }

  sidebarOptions: any = [
    {
      title: 'Dashboard',
      svgUrl: '../assets/svgIcons/home.svg',
      route: '/main/dashboard',
      isSelected: true,
    },
    {
      title: 'Work Orders',
      svgUrl: '../assets/svgIcons/workorder.svg',
      route: '/main/workorders',
      isSelected: false,
    },
    // {
    //   title: 'Inbox',
    //   svgUrl: '../assets/svgIcons/inbox.svg',
    //   route: '/main/inbox',
    //   isSelected: false,
    // },
    {
      title: 'Transaction',
      svgUrl: '../assets/svgIcons/wallet.svg',
      route: '/main/transaction',
      isSelected: false,
    },
    {
      title: 'Employees',
      svgUrl: '../assets/svgIcons/employee.svg',
      route: '/main/employees',
      isSelected: false,
    },
    {
      title: 'Customers',
      svgUrl: '../assets/svgIcons/usericon.svg',
      route: '/main/users',
      isSelected: false,
    },
    {
      title: 'Services',
      svgUrl: '../assets/svgIcons/service.svg',
      route: '/admin/services',
      isSelected: false,
    },
    {
      title: 'Banner',
      svgUrl: '../assets/svgIcons/banner.svg',
      route: '/admin/banner',
      isSelected: false,
    },
    {
      title: 'Settings',
      svgUrl: '../assets/svgIcons/setting.svg',
      route: '/main/settings',
      isSelected: false,
    },
    // {
    //   title: 'Help',
    //   svgUrl: '../assets/svgIcons/helpicon.svg',
    //   route: '/main/faq',
    //   isSelected: false,
    // },
    // {
    //   title: 'Privacy Policy',
    //   svgUrl: '../assets/svgIcons/home.svg',
    //   route: '/main/privacyPolicy',
    //   isSelected: false,
    // },
    // {
    //   title: 'Logout',
    //   svgUrl: '../assets/svgIcons/logout.svg',
    //   route: '/main/settings',
    //   isSelected: false,
    // },
  ];

  sideBarCopy = [...this.sidebarOptions];

  userDetails: any;
  async sideBar() {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);

    if (this.userDetails == null) {
      this.router.navigate(['/auth/login']);
      return false;
    } else {
      this.sidebarOptions = [...this.sideBarCopy];
      this.sidebarOptions.forEach((data: any) => {
        if (data != null && data != undefined) {
          data['isSelected'] = false;
        }
      });
      const param = {
        email: this.userDetails['email'].trim(),
      };
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      const URL = `${API.domain + API.endPoint.fetchEmployee}`;
      await this.postMethodWithToken(param, URL, httpHeaders).then(
        (data: any) => {
          if (data['success']) {
            if (data['result'] != null) {
              this.userInfo = data['result'];
              var list: any = [];
              if (this.userInfo != null) {
                if (this.userInfo['employeeType'] != 'Admin') {
                  if (this.userInfo['accessControlList'].length > 0) {
                    this.userInfo['accessControlList'].forEach(
                      (access: any) => {
                        var side = this.sidebarOptions.filter(
                          (sidebar: any) => sidebar['title'] == access
                        );
                        if (side.length > 0) {
                          list.push(side[0]);
                        }
                      }
                    );
                    this.sidebarOptions = [...list];
                    // this.gotoComponent(this.sidebarOptions [0]['title']);
                  }
                }
                return true;
              } else {
                this.router.navigate(['/auth/login']);
                return false;
              }
            }
          }
          return true;
        }
      );
      return true;
    }
  }

  async setSideBarState(urlPath: any) {
    let valid = await this.sideBar();
    if (!valid) {
      return;
    }
    if (urlPath == undefined) {
      this.sidebarOptions[0].isSelected = true;
    } else {
      let valid = this.checkIfUrlIsValid();
      if (!valid) {
        this.gotoComponent(this.sidebarOptions[0].title);
        this.sidebarOptions[0]['isSelected'] = true;
      } else {
        this.sidebarOptions.forEach((option: any) => {
          if (option != null && option != undefined) {
            if (option.route == '/' + urlPath[3] + '/' + urlPath[4]) {
              option['isSelected'] = true;
            }
          }
        });
      }
    }
  }

  checkIfUrlIsValid() {
    let urlPath = window.location.href.split('/');
    let index = this.sidebarOptions.findIndex(
      (data: any) => data['route'] == '/' + urlPath[3] + '/' + urlPath[4]
    );
    if (index == -1) {
      return false;
    } else {
      return true;
    }
  }

  gotoComponent(title: String) {
    this.sidebarOptions.forEach((option: any) => {
      if (option != null && option != undefined) {
        if (option['title'] == title) {
          option['isSelected'] = true;
        } else {
          option['isSelected'] = false;
        }
      }
    });

    switch (title) {
      case 'Dashboard':
        this.router.navigate(['/main/dashboard']);
        break;
      case 'Work Orders':
        this.router.navigate(['/main/workorders']);
        break;
      case 'Inbox':
        this.router.navigate(['/main/inbox']);
        break;
      case 'Transaction':
        this.router.navigate(['/main/transaction']);
        break;

      case 'Employees':
        this.router.navigate(['/main/employees']);
        break;
      case 'Customers':
        this.router.navigate(['/main/users']);
        break;

      case 'Services':
        this.router.navigate(['/main/services']);
        break;
      case 'Banner':
        this.router.navigate(['/main/banner']);
        break;
      case 'Settings':
        this.router.navigate(['/main/settings']);
        break;
      // case 'Help':
      //   this.router.navigate(['/main/faq']);
      //   break;
      // case 'Privacy Policy':
      //   this.router.navigate(['/main/privacy-policy']);
      //   break;
      case 'Logout':
        localStorage.removeItem('O2-click-WEB');
        this.router.navigate(['/auth/login']);
        break;
      default:
        this.router.navigate(['/main/dashboard']);
        break;
    }
  }

  fetchCourseFromService(param: any, url: string) {
    return new Promise((resolve) => {
      this._httpClient.post(url, param).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }

  putMethodWithToken(param: any, url: string, httpHeaders: any) {
    return new Promise((resolve) => {
      this._httpClient.put(url, param, { headers: httpHeaders }).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }
  postMethodWithToken(param: any, url: string, httpHeaders: any) {
    return new Promise((resolve) => {
      this._httpClient.post(url, param, { headers: httpHeaders }).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }
  getMethodWithToken(url: string, httpHeaders: any) {
    return new Promise((resolve) => {
      this._httpClient.get(url, { headers: httpHeaders }).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }
  putMethod(param: any, url: string) {
    return new Promise((resolve) => {
      this._httpClient.put(url, param).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }
  postMethod(param: any, url: string) {
    return new Promise((resolve) => {
      this._httpClient.post(url, param).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }
  getMethod(url: string) {
    return new Promise((resolve) => {
      this._httpClient.get(url).subscribe(
        (data) => resolve(data),
        (err) => resolve(err)
      );
    });
  }

  setData(data: any) {
    return (this.information = data);
  }
  getData() {
    return this.information;
  }

  setServiceDetailsData(data: any) {
    return (this.serviceDetailsData = data);
  }
  getServiceDetailsData() {
    return this.serviceDetailsData;
  }

  setUserData(data: any) {
    return (this.userDetailData = data);
  }
  getUserData() {
    return this.userDetailData;
  }
}

// {
//   title: 'Help',
//   svgUrl: '../assets/svgIcons/helpicon.svg',
//   route: '/main/logout',
//   isSelected: false,
// },
// {
//   title: 'Logout',
//   svgUrl: '../assets/svgIcons/logouticon.svg',
//   route: '/main/logout',
//   isSelected: false,
// },
