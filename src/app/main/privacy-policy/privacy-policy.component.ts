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


@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
export class PrivacyPolicyComponent implements OnInit {
  userDetails: any;
  privacyPolicyDetail:any;
  addEditPrivacyPolicyForm: FormGroup = new FormGroup({
    contentText: new FormControl('', [Validators.required,Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),]),
  });
  htmlContent:any;
  constructor(private service: AppService,
    private formBuilder: FormBuilder
) { 
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.addEditPrivacyPolicyForm = this.formBuilder.group({
      contentText: new FormControl('', [Validators.required,Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),]),
    });
    this.fetchData();
  }

  fetchData() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchPrivacyPolicy}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.privacyPolicyDetail = data['result'][0];
          this.htmlContent = this.privacyPolicyDetail.value;
        }
      });
    } catch (err) {
      console.log(err);
    }
  }

}
