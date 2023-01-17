import { Component, OnInit } from '@angular/core';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-banner-list',
  templateUrl: './banner-list.component.html',
  styleUrls: ['./banner-list.component.scss'],
})
export class BannerListComponent implements OnInit {
  isLoading: Boolean = false;
  Page = 1;
  listOfBanners: any = [];
  listOfBannerToDisplay: any = [];
  timer: any;
  searchString: String = '';
  userDetails: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchBanners();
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
            String(transa["link"])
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

  onchange(value: any, info: any) {
    let status: any;
    if (value._checked == false) {
      status = true;
    } else {
      status = false;
    }
    let param = {
      status: status,
      id: info._id,
    };
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.updateBannerStatus}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
          }
        });
    } catch (err) {
      console.log(err);
    }
  }

  goToDetails(info: any) {
    this.route.navigate(['main/banner/banner-update', { id: info._id }]);
  }
}
