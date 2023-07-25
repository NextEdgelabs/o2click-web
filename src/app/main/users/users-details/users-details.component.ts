import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';
import { ViewDocumentsComponent } from '../view-documents/view-documents.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

@Component({
  selector: 'app-users-details',
  templateUrl: './users-details.component.html',
  styleUrls: ['./users-details.component.scss'],
})
export class UsersDetailsComponent implements OnInit {
  isLoading: boolean = true;
  userDetails: any;
  userServiceDetails: any = [];
  PendingService: any = [];
  userId: any;
  userDetail: any;
  newArr: any;
  constructor(
    private service: AppService,
    private matDialog: MatDialog,
    private ActivedRoute: ActivatedRoute,
    private route: Router
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.userId = this.ActivedRoute.snapshot.paramMap.get('id');
    this.getDetails();
  }

  backHandler() {
    this.route.navigate(['/main/users']);
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchUserWithId + `/${this.userId}`}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.userDetails = data.result;
        }
        this.getData();
      });
    } catch (err) {
      this.getData();
      console.log(err);
    }
  }

  getData() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        id: this.userId,
      };
      URL = `${API.domain + API.endPoint.fetchUserEnrollService}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });

      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          this.userServiceDetails = data.result;
          this.userServiceDetails.forEach((element: any) => {
            if (element.customerServiceStatus == 'Pending') {
              this.PendingService.push(element);
            }
          });
          this.PendingService.sort(
            (a: any, b: any) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          console.log(this.PendingService);
          this.isLoading = false;
        });
    } catch (err) {
      console.log(err);
      this.isLoading = false;
    }
  }

  openDoc(doc: any, type: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { doc, type };
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '50rem';
    dialogConfig.height = '50rem';
    let dialogRef = this.matDialog.open(ViewDocumentsComponent, dialogConfig);
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
        }
      }
    );
  }
}
