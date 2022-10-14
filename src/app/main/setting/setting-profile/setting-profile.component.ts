import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-setting-profile',
  templateUrl: './setting-profile.component.html',
  styleUrls: ['./setting-profile.component.scss'],
})
export class SettingProfileComponent implements OnInit {
  userDetails: any;
  isChangeImageLoading:boolean = false;
  isEditClicked: boolean = false;
  isLoading: boolean = false;
  employee: any = [];
  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;
  constructor(private service: AppService, private route: Router) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchLoginEmployeeDetails();
  }

  selectFile(event: any) {
    this.selectedFileContent = event.target.files;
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
    this.changeImage();
  }

  changeImage() {
    this.isChangeImageLoading = true;
    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
    formdata.set('id', this.employee['_id']);

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
      headers: new Headers({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      }),
    };
    const URL = `${API.domain + API.endPoint.changeProfileImage}`;
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                console.log(res['result']);
                this.isChangeImageLoading = false;
                this.fetchLoginEmployeeDetails();
              } else {
                // this.showErrorToaster(res['message'], 'Error');
              }
            });
          }
        })
        .catch((error) => {
          this.isChangeImageLoading = false;
          // this.cancel('Error');
          console.log('error', error);
        });
      return;
    } catch (error) {
      // this.isLoading = false;
      // this.cancel('Error');
    }
  }

  removeProfileImage() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        id: this.employee['_id'],
      };
      URL = `${API.domain + API.endPoint.removeProfileImage}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.fetchLoginEmployeeDetails();
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  handleClick() {
    this.isEditClicked = true;
  }
  cancel() {
    this.isEditClicked = false;
  }

  fetchLoginEmployeeDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        phone: this.userDetails['phone'],
      };
      URL = `${API.domain + API.endPoint.fetchLoginUser}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.employee = data['result'];
            this.isLoading = false;
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  onSubmit(form: NgForm) {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        id : this.employee['_id'],
        name: form.value.fullName,
        address: form.value.address,
        email: form.value.email
      };
      URL = `${API.domain + API.endPoint.updateProfileDetails}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.isEditClicked = false;
            this.fetchLoginEmployeeDetails();
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
}
