import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgForm } from '@angular/forms';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-banner-details',
  templateUrl: './banner-details.component.html',
  styleUrls: ['./banner-details.component.scss'],
})
export class BannerDetailsComponent implements OnInit {
  isButtonClicked: Boolean = false;
  isupdatevisible: Boolean = true;
  radioValue: any;
  isLoading: Boolean = false;
  isEditBannerLoading: Boolean = false;
  path: any;
  link: any;
  bannerId: any;
  banner: any = [];
  paths: any = [];

  isUpdateClicked: Boolean = false;
  selectedFileContent: any = [];

  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;
  userDetails: any;
  constructor(
    private _Activatedroute: ActivatedRoute,
    private service: AppService,
    private toastrService: ToastrService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.bannerId = this._Activatedroute.snapshot.paramMap.get('id');
    this.fetchBannerWithId();
    this.fetchBannerPath();
  }
  backHandler() {
    this.route.navigate(['/main/banner']);
  }


  updateClicked() {
    this.isButtonClicked = true;
    this.isupdatevisible = false;
    this.isUpdateClicked = true;
  }

  cancel() {
    this.isUpdateClicked = false;
    this.isButtonClicked = false;
    this.isupdatevisible = true;
  }

  selectFile(event: any) {
    // this.selectedFileContent = event.target.files;
    this.selectedFileContent1st = event.target.files[0];
    console.log(this.selectedFileContent1st);
    this.selectedFileContentName = this.selectedFileContent1st['name'];
    this.selectedFileContentExtension = String(
      this.selectedFileContent1st['name']
    ).split('.')[
      String(this.selectedFileContent1st['name']).split('.').length - 1
    ];
    var reader = new FileReader();
    reader.onload = (event1: any) => {
      this.defaultFileContent = event1.target.result;
    };
    reader.readAsDataURL(this.selectedFileContent1st);
  }

  fetchBannerWithId() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        id: this.bannerId,
      };
      URL = `${API.domain + API.endPoint.fetchBannerWithId}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          console.log(data);
          if (data['success']) {
            this.banner = data.result;
            this.isLoading = false;
            this.link = data.result['link'];
            if (this.banner.link != undefined && this.banner.link != null) {
              this.radioValue = 'externalLink';
            }
            if (this.banner.path != undefined && this.banner.path != null) {
              this.radioValue = 'path';
            }
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  fetchBannerPath() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchBannersPath}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.isLoading = false;

          data.result.forEach((element: any) => {
            this.paths = element.value;
            element['paths'] = this.paths;
          });
        }
        console.log(this.paths);
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  selected(data: any) {
    this.path = data;
  }

  handleClick(event: any) {
    this.radioValue = event.target.value;
  }
  updateBanner() {
    this.isEditBannerLoading = true;
    var formdata = new FormData();

    formdata.set(
      'fileContent',
      this.selectedFileContent1st
        ? this.selectedFileContent1st
        : this.banner['imageUrl']
    );
    if (this.radioValue == 'path') {
      formdata.set('path', this.path ? this.path : this.banner['path']);
    }else{
      formdata.set('path', "");
    }
    if (this.radioValue == 'externalLink') {
      formdata.set('link', this.link ? this.link : '');
    }else{
      formdata.set('link', "");
    }
    // formdata.set('link', this.link ? this.link : '');
    // formdata.set('path', this.path ? this.path : this.banner['path']);
    formdata.set('id', this.bannerId);

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
      headers: new Headers({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      }),
    };
    const URL = `${API.domain + API.endPoint.updateBanner}`;
    console.log(formdata);
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.isEditBannerLoading = false;
                this.showSuccessToaster(res['message'], 'Success');
                this.route.navigate(['main/banner']);
                this.isButtonClicked = false;
                this.isupdatevisible = true;
                this.isUpdateClicked = false;
              } else {
                this.isEditBannerLoading = false;
                this.showWarningToaster('Unable to edit banner', 'Warning');
              }
            });
          }
        })
        .catch((error) => {
          this.isEditBannerLoading = false;
          this.showWarningToaster('Unable to edit banner', 'Warning');
          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isEditBannerLoading = false;
      this.showWarningToaster('Unable to edit banner', 'Warning');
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
}
