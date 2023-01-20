import { HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-exprees-service-model',
  templateUrl: './exprees-service-model.component.html',
  styleUrls: ['./exprees-service-model.component.scss']
})
export class ExpreesServiceModelComponent implements OnInit {

  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  userDetails: any;
  isLoading: Boolean = false;
  count:any
  constructor(
    public dialogRef: MatDialogRef<ExpreesServiceModelComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: AppService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.expressServiceCount()
  }

  close(){
    this.route.navigate(['/main/dashboard']);
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  view(){
    this.service.sidebarOptions[1]['isSelected'] = true;
    this.service.sidebarOptions[0]['isSelected'] = false;
    this.route.navigate(['/main/workorders']);
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }

  expressServiceCount() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchExpressServiceCount}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        this.count = data.result;
        console.log(this.count)
      });
    } catch (err) {
      console.log(err);
    }
  }
}
