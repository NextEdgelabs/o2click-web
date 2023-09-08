import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { io } from 'socket.io-client';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class NotificationSocketioService {
  socket: any;
  data: any;
  unReadedMsg: any = [];
  isNotificationLoading: boolean = true;

  listOfNotifications: any = [];
  userDetails: any;
  constructor(
    private http: HttpClient,
    private route: Router,
    private toastrService: ToastrService,
    public as: AppService
  ) {
    this.socket = io(environment.SOCKET_ENDPOINT, {
      forceNew: true,
      transports: ['websocket'],
    });
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {}

  async fetchNewNotification() {
    this.isNotificationLoading = true;
    this.unReadedMsg = [];
    try {
      let URL = `${API.domain + API.endPoint.fetchNewNotifcationCount}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      await this.as
        .postMethodWithToken({}, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            if (this.userDetails.role == 'Manager') {
              data['result'].forEach((element: any) => {
                if (element.manager != null && element.manager != undefined) {
                  this.unReadedMsg.push(element);
                }
              });
            } else {
              data['result'].forEach((element: any) => {
                if (element.manager == null && element.employee == null) {
                  this.unReadedMsg.push(element);
                }
              });
            }
            if (data['result'].length == 0) {
              this.data = false;
            } else {
              this.data = true;
            }
          }
          // this.setupSocketConnection();
          this.isNotificationLoading = false;
        });
    } catch (error) {
      this.unReadedMsg = [];
      this.isNotificationLoading = false;
    }
  }

  async fetchNotification() {
    this.isNotificationLoading = true;
    this.listOfNotifications = [];
    try {
      let URL = `${API.domain + API.endPoint.fetchNotification}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      await this.as
        .postMethodWithToken({}, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            if (this.userDetails.role == 'Manager') {
              data['result'].forEach((element: any) => {
                if (element.manager != null && element.manager != undefined) {
                  this.listOfNotifications.push(element);
                }
              });
            } else {
              data['result'].forEach((element: any) => {
                if (element.manager == null && element.employee == null) {
                  this.listOfNotifications.push(element);
                }
              });
            }
            if (data['result'].length == 0) {
              this.data = false;
            } else {
              this.data = true;
            }
          }
          this.setupSocketConnection();
          this.fetchNewNotification();
        });
    } catch (error) {
      this.listOfNotifications = [];
      this.isNotificationLoading = false;
    }
  }

  sortDateFunction(a: any, b: any) {
    var dateA = new Date(a.updatedAt).getTime();
    var dateB = new Date(b.updatedAt).getTime();
    return dateA < dateB ? 1 : -1;
  }

  setupSocketConnection() {
    this.socket.on('new-admin-notification', (notification: any) => {
      let isExist = false;
      let index = -1;
      this.listOfNotifications.forEach((notificationEntry: any, i: number) => {
        if (notificationEntry['_id'] == notification['_id']) {
          isExist = true;
          index = i;
        }
      });
      if (isExist) {
        this.listOfNotifications[index] = notification;
      } else {
        if (this.userDetails.role == 'Admin') {
          if (notification['type'] == 'Message') {
            let messageToast = this.toastrService.success(
              `${notification['senderName']} ${notification['body']}.`,
              'New Message',
              {
                titleClass: 'titleClass',
                messageClass: 'messageClass',
              }
            );
            messageToast.onTap.subscribe((action: any) =>
              this.redirect(notification)
            );
          }
          if (notification['type'] == 'Transaction') {
            let transactionToast = this.toastrService.success(
              `${notification['body']}.`,
              'Tap to view',
              {
                titleClass: 'titleClass',
                messageClass: 'messageClass',
              }
            );
            transactionToast.onTap.subscribe((action: any) =>
              this.redirect(notification)
            );
          }
          if (notification['type'] == 'Order') {
            let orderToast = this.toastrService.success(
              `${notification['body']}.`,
              notification['title'],
              {
                titleClass: 'titleClass',
                messageClass: 'messageClass',
              }
            );
            orderToast.onTap.subscribe((action: any) =>
              this.redirect(notification)
            );
          }
          this.listOfNotifications.unshift(notification);
          this.unReadedMsg.push(notification);
        }
      }
    });
    this.socket.on('new-manager-notification', (notification: any) => {
      let isExist = false;
      let index = -1;
      this.listOfNotifications.forEach((notificationEntry: any, i: number) => {
        if (notificationEntry['_id'] == notification['_id']) {
          isExist = true;
          index = i;
        }
      });
      if (isExist) {
        this.listOfNotifications[index] = notification;
      } else {
        if (this.userDetails.role == 'Manager') {
          if (notification['type'] == 'Message') {
            let messageToast = this.toastrService.success(
              `${notification['senderName']} ${notification['body']}.`,
              'New Message',
              {
                titleClass: 'titleClass',
                messageClass: 'messageClass',
              }
            );
            messageToast.onTap.subscribe((action: any) =>
              this.redirect(notification)
            );
          }

          if (notification['type'] == 'Order') {
            let orderToast = this.toastrService.success(
              `${notification['body']}.`,
              notification['title'],
              {
                titleClass: 'titleClass',
                messageClass: 'messageClass',
              }
            );
            orderToast.onTap.subscribe((action: any) =>
              this.redirect(notification)
            );
          }

          this.listOfNotifications.unshift(notification);
          this.unReadedMsg.push(notification);
        }
      }
    });
  }
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

  redirect(info: any) {
    // this.removeClickedMessageFromList(info);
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
      this.as.postMethodWithToken(param, URL, httpHeaders).then((data: any) => {
        console.log(data);
        if (data['result']['order'].length != 0) {
          this.as.sidebarOptions.forEach((option: any) => {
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
          this.route.navigate([
            'main/transaction/withdrawal-details',
            { id: data['result']['transaction'][0]._id },
          ]);
          this.as.sidebarOptions.forEach((option: any) => {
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
          this.route.navigate([
            '/main/workorders/order-details',
            {
              id: data['result']['message'][0].workOrder['_id'],
              tab: data['result']['message'][0]['workOrder'][
                'employeeServiceStatus'
              ],
              chatView: true,
            },
          ]);
          this.as.sidebarOptions.forEach((option: any) => {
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
      console.log(err);
    }
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
