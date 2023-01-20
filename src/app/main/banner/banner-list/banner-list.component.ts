import { Component, OnInit } from '@angular/core';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-banner-list',
  templateUrl: './banner-list.component.html',
  styleUrls: ['./banner-list.component.scss'],
})
export class BannerListComponent implements OnInit {
  isLoading: Boolean = false;
  isActive: any;
  Page = 1;
  listOfBanners: any = [];
  listOfBannerToDisplay: any = [];
  timer: any;
  searchString: String = '';
  userDetails: any;
  constructor(
    private service: AppService,
    private toastrService: ToastrService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchBanners();
  }

  changeToActive(id: any) {
    var status = false;
    this.listOfBanners.forEach((element: any) => {
      if (element['_id'] == id) {
        element['isDeleted'] = false;
      }
    });
    this.onchange(status, id);
  }
  changeToInActive(id: any) {
    var status = true;
    this.listOfBanners.forEach((element: any) => {
      if (element['_id'] == id) {
        element['isDeleted'] = true;
      }
    });
    this.onchange(status, id);
  }
  
  fetchBanners() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        searchString: this.searchString,
      };
      URL = `${API.domain + API.endPoint.fetchBanners}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.isLoading = false;
            this.listOfBanners = data.result;
            this.listOfBanners.reverse();
            this.listOfBannerToDisplay = this.listOfBanners;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  async searchUser(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfBannerToDisplay = [...this.listOfBanners];
    if (this.searchString != '') {
      this.listOfBannerToDisplay.forEach((transa: any) => {
        if (
          String(transa['path'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['link'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase())
        ) {
          tempList.push(transa);
        }
      });
      this.listOfBannerToDisplay = [...tempList];
    } else {
      this.listOfBannerToDisplay = [...this.listOfBanners];
    }
  }

  onchange(status: any, id: any) {
    try {
      let URL = '';
      let param = {
        status: status,
        id: id,
      };
      URL = `${API.domain + API.endPoint.updateBannerStatus}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.showSuccessToaster(
              'Banner status changed successfully',
              'Success'
            );
          } else {
            this.showWarningToaster(
              'Unable to change banner status',
              'Warning'
            );
          }
        });
    } catch (err) {
      this.showWarningToaster('Unable to change banner status', 'Warning');
      console.log(err);
    }
  }

  goToDetails(info: any) {
    this.route.navigate(['main/banner/banner-update', { id: info._id }]);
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
}
