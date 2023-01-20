import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { io } from 'socket.io-client';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class NotificationSocketioService {
  socket: any;
  data: any;

  isNotificationLoading: boolean = true;

  listOfNotifications: any = [];
  userDetails: any;
  constructor(private http: HttpClient, private toastrService: ToastrService, public as: AppService) {
    this.socket = io(environment.SOCKET_ENDPOINT, {
      forceNew: true,
      transports: ["websocket"],
    });
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {
  }
  async fetchNotification() {
    this.isNotificationLoading = true;
    this.listOfNotifications = [];
    try {
      let URL = `${API.domain + API.endPoint.fetchNotification}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      await this.as.postMethodWithToken({}, URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.listOfNotifications = data['result'];
          if (data['result'].length == 0) {
            this.data = false;
          } else {
            this.data = true;
          }
        }
        this.setupSocketConnection();
        this.isNotificationLoading = false;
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
  };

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
        if (notification['type'] == 'Message') {
          this.showSuccessToaster(`${notification['senderName']} ${notification['body']}.`, 'New Message');
        }
        // if (notification['type'] == 'Signup') {
        //   this.showSuccessToaster(`${notification['senderName']} ${notification['body']}.`, 'New Signup');
        // }
        if (notification['type'] == 'Order') {
          this.showSuccessToaster(`${notification['senderName']} ${notification['body']}.`, 'New Order');
        }
        // if (notification['type'] == 'Transaction') {
        //   this.showSuccessToaster(`${notification['senderName']} ${notification['body']}.`, 'New Transaction');
        // }
        this.listOfNotifications.push(notification);
      }

    });

  }
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title, {
      titleClass: "titleClass",
      messageClass: "messageClass"
    },);
  }
}
