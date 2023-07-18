import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Router } from 'express';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss'],
})
export class PrivacyPolicyComponent implements OnInit {
  isLoading: boolean = true;
  isAddingData: boolean = false;
  userDetails: any;
  addEditPrivacyPolicyForm: FormGroup;
  privacyPolicyDetails: any;

  constructor(
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private as: AppService
  ) {
    this.addEditPrivacyPolicyForm = this.formBuilder.group({
      contentText: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
      ]),
    });
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {
    this.fetchData();
  }
  fetchData() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchPrivacyPolicy}`;
      this.as.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.addEditPrivacyPolicyForm
            .get('contentText')
            ?.setValue(data['result'][0]['value']);
          this.privacyPolicyDetails = data['result'];
          this.isLoading = false;
          console.log(this.addEditPrivacyPolicyForm);
        } else {
          this.addEditPrivacyPolicyForm.get('contentText')?.setValue('');
          this.isLoading = false;
        }
      });
    } catch (err) {
      console.log(err);
    }
  }
  async saveAboutUs() {
    this.isAddingData = true;
    if (this.privacyPolicyDetails == null) {
      const param = {
        state: 'PRIVACYPOLICY',
        content: this.addEditPrivacyPolicyForm.get('contentText')?.value,
      };
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      const URL = `${API.domain + API.endPoint.createInfo}`;
      await this.as
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.addEditPrivacyPolicyForm
              .get('contentText')
              ?.setValue(data['result'][0]['content']);
            this.isLoading = false;
            this.showSuccessToaster('Detail Added Successfully', 'Success');
          } else {
            this.addEditPrivacyPolicyForm.get('contentText')?.setValue('');
            this.isLoading = false;
            this.showErrorToaster(
              'Error Occurred while adding details. Try again',
              'Error'
            );
          }
          this.isAddingData = false;
        });
    } else {
      const param = {
        infoId: this.privacyPolicyDetails['_id'],
        content: this.addEditPrivacyPolicyForm.get('contentText')?.value,
      };
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      const URL = `${API.domain + API.endPoint.updateInfo}`;
      await this.as
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.addEditPrivacyPolicyForm
              .get('contentText')
              ?.setValue(data['result'][0]['value']);
            this.isLoading = false;
            this.showSuccessToaster('Detail Updated Successfully', 'Success');
          } else {
            this.addEditPrivacyPolicyForm.get('contentText')?.setValue('');
            this.isLoading = false;
            this.showErrorToaster(
              'Error Occurred while editing details. Try again',
              'Error'
            );
          }
          this.isAddingData = false;
        });
    }
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastr.success(message, title);
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastr.error(message, title);
  }
}
