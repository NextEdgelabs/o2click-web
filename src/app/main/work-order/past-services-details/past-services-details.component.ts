import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { API } from '../../../api';
import { AppService } from '../../../app.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-past-services-details',
  templateUrl: './past-services-details.component.html',
  styleUrls: ['./past-services-details.component.scss'],
})
export class PastServicesDetailsComponent implements OnInit {
  listOfPastService: any = [];
  isLoading: Boolean = false;

  userDetail: any;
  customerId: any;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();

  constructor(
    public dialogRef: MatDialogRef<PastServicesDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private ActivatedRoute: ActivatedRoute,
    private service: AppService,
    private route: Router
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchPastService();
  }

  fetchPastService() {
    try {
      let URL = '';

      let param = {
        id: this.data['id'],
      };
      URL = `${API.domain + API.endPoint.fetchPastServices}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data1: any) => {
          if (data1['success']) {
            this.listOfPastService = data1['result'];
          }
        });
    } catch (err) {
      console.log(err);
    }
  }

  goToDetails(id: any) {
    this.route.navigate(['/main/workorders/order-details', { id: id }]);
    this.closeActivityAtDialog.emit({ });
    this.dialogRef.close();
  }
}
