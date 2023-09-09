import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { io } from 'socket.io-client';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { environment } from 'src/environments/environment';

export interface MessageInfo {
  _id: string;
  sender: any;
  sentBy: string;
  chatRoom: any;
  content: any;
  customer: any;
  employee: any;
  newMessageCount: any;
  isViewed: boolean;
  isApproved: boolean;
  isDelivered: boolean;
  createdAt: Date;
  updatedAt: string;
  isActive: boolean;
  isDeleted: boolean;
}
// @Injectable({
//   providedIn: 'root'
// })
@Injectable()
export class ChatSocketioService {
  socket: any;
  workOrderId: any;
  chatRoomId: any;

  isMessageLoading: boolean = true;

  listOfMessage: Array<MessageInfo> = [];
  listOfMessageToDisplay: Array<MessageInfo> = [];
  userDetails: any;
  newMessageCount: any = [];
  constructor(private http: HttpClient, public as: AppService) {
    this.socket = io(environment.SOCKET_ENDPOINT, {
      forceNew: true,
      transports: ['websocket'],
    });
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {}
  async fetchMessageOfOrderChat() {
    this.isMessageLoading = true;
    this.listOfMessage = [];
    this.newMessageCount = [];
    try {
      let URL = `${
        API.domain +
        API.endPoint.fetchMessageOfOrderChat +
        `/${this.workOrderId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      await this.as.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.listOfMessage = data['result'];
          this.listOfMessageToDisplay = this.listOfMessage;
        }
        this.setupSocketConnection();
        this.isMessageLoading = false;
      });
    } catch (error) {
      this.listOfMessage = [];
      this.isMessageLoading = false;
    }
  }

  async fetchNewMessageCount() {
    this.isMessageLoading = true;
    this.listOfMessage = [];
    this.newMessageCount = [];
    try {
      let URL = `${
        API.domain + API.endPoint.fetchNewMessageCount + `/${this.workOrderId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      await this.as.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.newMessageCount = data['result'];
          console.log('count', this.newMessageCount);
        }
        this.setupSocketConnection();
        this.isMessageLoading = false;
      });
    } catch (error) {
      this.listOfMessage = [];
      this.isMessageLoading = false;
    }
  }

  sortDateFunction(a: any, b: any) {
    var dateA = new Date(a.updatedAt).getTime();
    var dateB = new Date(b.updatedAt).getTime();
    return dateA < dateB ? 1 : -1;
  }

  setupSocketConnection() {
    this.socket.on('new-message', (message: any) => {
      // this.listOfComplaint.forEach((cmpt: any) => {
      //   if (cmpt['chatRoom']['_id'] == message[0]['chatRoom']['_id']) {
      //     cmpt['lastMessage'] = message[0];
      //   }
      // });
      // this.fetchNewMessageCount()
      if (this.workOrderId == message[0]['chatRoom']['workOrder']) {
        let isExist = false;
        let index = -1;
        this.listOfMessage.forEach((messageEntry: MessageInfo, i: number) => {
          if (messageEntry['_id'] == message[0]['_id']) {
            isExist = true;
            index = i;
          }
        }); 
        if (isExist) {
          this.listOfMessage[index] = message[0];
        } else {
          this.newMessageCount.push(message[0]);
          this.listOfMessage.push(message[0]);
        }
      }
    });
  }
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}
