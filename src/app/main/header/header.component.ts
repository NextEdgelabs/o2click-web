import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { AppService } from 'src/app/app.service';
import { DropDownItem } from '../1component/dropdown/dropdown.component';
import { NotificationComponent } from '../notification/notification.component';
import { NotificationSocketioService } from '../notificationSocketio.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss', './header-sidebar.scss'],
})
export class HeaderComponent implements OnInit {
  _opened: boolean = false;
  closeDropDown: boolean = false;
  dropDownItem: Array<DropDownItem> = [
    // {
    //   label: 'Profile',
    //   value: 'Profile',
    //   prefixIcon: '../../../assets/img/user.png',
    //   suffixText: '',
    //   defaultSelected: false,
    // },

    // {
    //   label: 'Notification',
    //   value: 'Notification',
    //   prefixIcon: '../../../assets/img/setting.png',
    //   suffixText: '',
    //   defaultSelected: false,
    // },

    {
      label: 'Logout',
      value: 'Logout',
      prefixIcon: '../../../assets/img/logout.png',
      suffixText: '',
      defaultSelected: false,
      isSeperator: true,
    },
  ];
  dropDownStyle: any = {
    width: '200px',
  };
  suffixStyle: any = {
    'background-color': '#1cbb8c',
    color: '#00000',
  };
  userDetail: any;
  count: any = [];
  constructor(
    public routes: ActivatedRoute,
    private router: Router,
    public appService: AppService,
    private matDialog: MatDialog,
    public notificationService: NotificationSocketioService
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);

    if (this.userDetail != null) {
      // this.as.setSideBarState(window.location.href.split('/'));
    } else {
      // this.router.navigate(['/layout/course']);
    }
  }

  ngOnInit(): void {}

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
        localStorage.removeItem('O2-click-WEB');
        this.router.navigate(['/auth/login']);

        break;

      default:
        break;
    }
  }
  closeDropDwnHandler(event: any) {
    this.closeDropDown = event;
  }
  // openNotification() {

  //   const dialogConfigAssgin = new MatDialogConfig();
  //   dialogConfigAssgin.data = {  };
  //   dialogConfigAssgin.width = '65vw';
  //   dialogConfigAssgin.height = '65vh';
  //   dialogConfigAssgin.panelClass = 'custom-Notification-container';
  //   let dialogRefedit = this.matDialog.open(
  //     NotificationComponent,
  //     dialogConfigAssgin
  //   );
  //   dialogRefedit.updatePosition(dialogConfigAssgin.position);
  //   dialogRefedit.afterClosed().subscribe((result: undefined) => {
  //     if (result != undefined) {
  //     }
  //   });
  //   dialogRefedit.componentInstance.closeActivityAtDialog.subscribe(
  //     async (res: null) => {
  //       if (res == null) {
  //         return;
  //       } else {
  //       }
  //     }
  //   );
  //  }
}
