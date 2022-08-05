import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { data } from 'jquery';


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
  providedIn: 'root'
})
export class AppService {
  userDetail: any;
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
    this.userDetail = JSON.parse(localStorage.getItem('TGV2WebAdminDetails')!);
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
      route: '/main/workOrders',
      isSelected: false,
    },
    {
      title: 'Inbox',
      svgUrl: '../assets/svgIcons/inbox.svg',
      route: '/main/inbox',
      isSelected: false,
    },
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
      title: 'Users',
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
    {
      title: 'Help',
      svgUrl: '../assets/svgIcons/helpicon.svg',
      route: '/main/logout',
      isSelected: false,
    },
    {
      title: 'Logout',
      svgUrl: '../assets/svgIcons/logouticon.svg',
      route: '/main/logout',
      isSelected: false,
    },
  ];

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
      case 'Users':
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
    return this.information = data
  }
  getData() {
    return this.information
  }

  setServiceDetailsData(data: any) {
    return this.serviceDetailsData = data;
  }
  getServiceDetailsData() {
    return this.serviceDetailsData
  }

  setUserData(data: any) {
    return this.userDetailData = data
  }
  getUserData() {
    return this.userDetailData;
  }

}


