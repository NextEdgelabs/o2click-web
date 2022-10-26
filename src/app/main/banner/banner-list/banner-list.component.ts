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
  banners: any = [];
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
            this.banners = data.result;
            this.banners.reverse();
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  async searchUser() {
    if (this.searchString != '') {
      try {
        clearTimeout(this.timer);
        this.isLoading = true;
        this.banners = [];
        this.fetchBanners();
      } catch (error) {
        this.isLoading = false;
        this.banners = [];
      }
    } else {
      this.banners = [];
      this.fetchBanners();
    }
    // this.dateResult = null;
  }

  // this.dateResult = null;
  async searchUserWhileTyping() {
    clearTimeout(this.timer);
    this.timer = setTimeout(async () => {
      if (this.searchString != '') {
        try {
          this.isLoading = true;
          this.banners = [];
          this.fetchBanners();
        } catch (error) {
          this.isLoading = false;
          this.banners = [];
        }
      } else {
        this.banners = [];
        this.fetchBanners();
      }
    }, 2000);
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
