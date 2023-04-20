import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  NgForm,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-setting-profile',
  templateUrl: './setting-profile.component.html',
  styleUrls: ['./setting-profile.component.scss'],
})
export class SettingProfileComponent implements OnInit {
  userDetails: any;
  editProfile: FormGroup;
  isChangeImageLoading: boolean = false;
  isImageRemoveLoading: boolean = false;
  isEditClicked: boolean = false;
  isLoading: boolean = false;
  submitted: boolean = false;
  isEditProfileLoading: boolean = false;
  employee: any = [];
  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;
  constructor(
    private service: AppService,
    private toastrService: ToastrService,
    private route: Router,
    private formBuilder: FormBuilder
  ) {
    this.editProfile = this.formBuilder.group({
      fullName: new FormControl(null, [Validators.required]),
      email: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
    });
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
                this.showSuccessToaster(
                  'Profile image changed successfully',
                  'Success'
                );
                this.fetchLoginEmployeeDetails();
              } else {
                this.isChangeImageLoading = false;
                this.showWarningToaster(
                  'Unable to change profile image',
                  'Warning'
                );
              }
            });
          }
        })
        .catch((error) => {
          this.isChangeImageLoading = false;
          this.showWarningToaster('Unable to change profile image', 'Warning');
          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isChangeImageLoading = false;
      this.showWarningToaster('Unable to change profile image', 'Warning');
    }
  }

  removeProfileImage() {
    this.isImageRemoveLoading = true;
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
            this.isImageRemoveLoading = false;
            this.showSuccessToaster(
              'Profile image removed successfully',
              'Success'
            );
            this.fetchLoginEmployeeDetails();
          }
        });
    } catch (err) {
      this.isImageRemoveLoading = false;
      this.showWarningToaster('Unable to removed profile image', 'Warning');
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
            this.editProfile.get('fullName')?.setValue(this.employee.fullName);
            this.editProfile.get('email')?.setValue(this.employee.email);
            this.editProfile.get('address')?.setValue(this.employee.empAddress);
          }
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }
  get f() {
    return this.editProfile.controls;
  }
  onSubmit() {
    this.isEditProfileLoading = true;
    this.submitted = true;
    if (this.editProfile.invalid) {
      this.isEditProfileLoading = false;
      return;
    }
    try {
      let URL = '';
      let param = {
        id: this.employee['_id'],
        name: this.editProfile.get('fullName')?.value,
        address: this.editProfile.get('address')?.value,
        email: this.editProfile.get('email')?.value,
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
            this.isEditProfileLoading = false;
            this.showSuccessToaster(
              'Profile details edited successfully',
              'Success'
            );
            this.fetchLoginEmployeeDetails();
          }
        });
    } catch (err) {
      this.isEditProfileLoading = false;
      this.showWarningToaster('Unable to edit profile details', 'Warning');
      console.log(err);
    }
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
