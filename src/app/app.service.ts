import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { webApi } from './api';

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
      svgUrl: '../assets/svgIcons/users.svg',
      route: '/main/dashboard',
      isSelected: false,
    },
    {
      title: 'Work Orders',
      svgUrl: '../assets/svgIcons/mycourse1.svg',
      route: '/main/workOrders',
      isSelected: false,
    },
    {
      title: 'Inbox',
      svgUrl: '../assets/svgIcons/quiz1.svg',
      route: '/main/inbox',
      isSelected: false,
    },
    {
      title: 'Employees',
      svgUrl: '../assets/svgIcons/offers.svg',
      route: '/main/employees',
      isSelected: false,
    },
    {
      title: 'Users',
      svgUrl: '../assets/svgIcons/users.svg',
      route: '/main/users',
      isSelected: false,
    },
    {
      title: 'Services',
      svgUrl: '../assets/img/banner.png',
      route: '/admin/services',
      isSelected: false,
    },
    {
      title: 'Settings',
      svgUrl: '../assets/svgIcons/help.svg',
      route: '/main/settings',
      isSelected: false,
    },
    {
      title: 'Help',
      svgUrl: '../assets/img/logout.svg',
      route: '/main/logout',
      isSelected: false,
    },
    {
      title: 'Logout',
      svgUrl: '../assets/img/logout.svg',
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

      case 'Employees':
        this.router.navigate(['/main/employees']);
        break;
      case 'Users':
        this.router.navigate(['/main/users']);
        break;

      case 'Services':
        this.router.navigate(['/main/services']);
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

   }}
