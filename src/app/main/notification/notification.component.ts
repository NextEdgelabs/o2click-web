import { HttpHeaders } from '@angular/common/http';
import {
  Component,
  EventEmitter,
  Inject,
  OnInit,
  Output,
  ChangeDetectorRef,
  Input,
} from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { NotificationSocketioService } from '../notificationSocketio.service';
import moment from 'moment';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit {
  @Output() closeDropDwn: EventEmitter<any> = new EventEmitter();
  isLoading: Boolean = false;
  userDetails: any;
  // currentTime: any;
  tabStatus = '';
  count: any = [];
  employee: any;
  listOfNotifications: any = [];
  constructor(
    private service: AppService,
    public notificationService: NotificationSocketioService,
    private route: Router,
    public cdr: ChangeDetectorRef
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    // this.currentTime = moment().format();
  }

  ngOnInit(): void {
    this.notificationService.fetchNotification();
    this.setPeriodicRefresh(1);
  }

  getMinimalisticRelativeTime(dateTime) {
    if (!dateTime) {
      return null;
    }

    const today = moment();

    const time = moment(dateTime);

    const diff = today.diff(time);

    const duration = moment.duration(diff);
    if (duration.years() > 0) {
      return duration.years() + 'y';
    } else if (duration.weeks() > 0) {
      return duration.weeks() + 'w';
    } else if (duration.days() > 0) {
      return duration.days() + 'd';
    } else if (duration.hours() > 0) {
      return duration.hours() + 'h';
    } else if (duration.minutes() > 0) {
      return duration.minutes() + 'm';
    } else if (duration.minutes() < 1) {
      return '1s';
    }
    return duration;
  }

  setPeriodicRefresh(minutes) {
    setInterval(() => {
      this.cdr.markForCheck();
    }, minutes * 10 * 6000);
  }

  close() {
    this.closeDropDwn.emit(true);
  }
  Onchange(event: any) {
    this.tabStatus = event.tab['textLabel'];
    // this.fetchNotification(event);
  }

  // fetchNotification(event: any) {
  //   this.isLoading = true;
  //   try {
  //     let URL = '';
  //     URL = `${API.domain + API.endPoint.fetchNotification}`;
  //     const httpHeaders = new HttpHeaders({
  //       Authorization: `Bearer ${this.userDetails['accessToken']}`,
  //     });
  //     this.service
  //       .postMethodWithToken({}, URL, httpHeaders)
  //       .then((data: any) => {
  //         console.log(data);
  //         if (data['success']) {
  //           this.isLoading = false;
  //           this.listOfNotifications = data['result'];
  //           if (data['result'].length == 0) {
  //             this.data = false;
  //           } else {
  //             this.data = true;
  //           }
  //         }
  //       });
  //   } catch (err) {
  //     this.isLoading = false;
  //     console.log(err);
  //   }
  // }

  handleClick(info: any) {
    this.notificationService.unReadedMsg.filter((element) => {
      element._id != info._id;
    });
  }

  redirect(info: any) {
    this.isLoading = true;
    this.handleClick(info);
    try {
      let URL = '';
      let param = {
        id: info.featureId,
        notificationId: info._id,
      };

      URL = `${API.domain + API.endPoint.redirectToNotification}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);

          if (data['result']['order'].length != 0) {
            this.isLoading = false;
            this.closeDropDwn.emit(true);
            this.service.sidebarOptions.forEach((option: any) => {
              if (option != null && option != undefined) {
                if (option['title'] == 'Work Orders') {
                  option['isSelected'] = true;
                } else {
                  option['isSelected'] = false;
                }
              }
            });
            this.route.navigate([
              '/main/workorders/order-details',
              { id: data['result']['order'][0]._id },
            ]);
          }
          if (data['result']['transaction'].length != 0) {
            this.isLoading = false;
            this.closeDropDwn.emit(true);
            console.log(this.closeDropDwn.emit(true));
            this.route.navigate([
              'main/transaction/transaction-details',
              { id: data['result']['transaction'][0]._id },
            ]);
            this.service.sidebarOptions.forEach((option: any) => {
              if (option != null && option != undefined) {
                if (option['title'] == 'Transaction') {
                  option['isSelected'] = true;
                } else {
                  option['isSelected'] = false;
                }
              }
            });
          }
          if (data['result']['message'].length != 0) {
            this.isLoading = false;
            this.closeDropDwn.emit(true);
            console.log(this.closeDropDwn.emit(true));
            this.route.navigate([
              '/main/workorders/order-details',
              {
                id: data['result']['message'][0]['workOrder']['_id'],
                tab: data['result']['message'][0]['workOrder'][
                  'employeeServiceStatus'
                ],
                chatView: true,
              },
            ]);
            this.service.sidebarOptions.forEach((option: any) => {
              if (option != null && option != undefined) {
                if (option['title'] == 'Work Orders') {
                  option['isSelected'] = true;
                } else {
                  option['isSelected'] = false;
                }
              }
            });
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
