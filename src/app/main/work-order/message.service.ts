import { Injectable, OnDestroy } from '@angular/core';
import { Observable, Subject, timer } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { switchMap, tap, share, retry, takeUntil } from 'rxjs/operators';
import { API } from 'src/app/api';
export interface MessageInfo {
  _id: string;
  sender: any;
  sentBy: string;
  chatRoom: any;
  content: any;
  customer: any;
  employee: any;
  isViewed: boolean;
  isApproved: boolean;
  isDelivered: boolean;
  createdAt: Date;
  updatedAt: string;
  isActive: boolean;
  isDeleted: boolean;
}
@Injectable()
export class MessageService implements OnDestroy {
  workOrderId: any;
  allMessages$!: Observable<any>;
  private stopPolling = new Subject();
  constructor(private http: HttpClient) {
    if (this.workOrderId != null && this.workOrderId != undefined) {
      this.allMessages$ = timer(1, 2000000000).pipe(
        switchMap(() =>
          http.get<any>(
            `${API.domain + API.endPoint.fetchMessageOfOrderChat}/${this.workOrderId
            }`
          )
        ),
        retry(),
        share(),
        takeUntil(this.stopPolling)
      );
    }
  }
  getMessageInitially() {
    this.allMessages$ = timer(1, 2000000000).pipe(
      switchMap(() =>
        this.http.get<any>(
          `${API.domain + API.endPoint.fetchMessageOfOrderChat}/${this.workOrderId
          }`
        )
      ),
      retry(),
      share(),
      takeUntil(this.stopPolling)
    );
  }
  getAllMessages(): Observable<any> {
    return this.allMessages$!;
  }
  ngOnDestroy() {
    this.stopPolling.next(0);
  }
}
