import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss', './header-sidebar.scss'],
})
export class HeaderComponent implements OnInit {
  _opened: boolean = false;

  constructor(
    public routes: ActivatedRoute,
    private router: Router,
    public appService: AppService
  ) {
    if (this.appService.userDetail != null) {
      // this.as.setSideBarState(window.location.href.split('/'));
    } else {
      // this.router.navigate(['/layout/course']);
    }
  }

  ngOnInit(): void { }

  _toggleOpened(): void {
    this._opened = !this._opened;
  }
  callBackHandler(event: any) {
    //console.log(event);
    switch (event) {
      case 'Profile':
        // this.gotoMyProfile();
        break;
      case 'Notification':
        // this.gotoMyNotification();
        break;
      case 'Logout':
        //console.log('Logout Clicked');
        // this.appService.listOfSideBar.forEach((element: any) => {
        //   element['isSelected'] = false;
        // });
        localStorage.removeItem('TGV2WebAdminDetails');
        this.router.navigate(['/auth/login']);

        break;

      default:
        break;
    }
  }
}
