import { Component, OnInit } from '@angular/core';
import { API } from '../api';
import { AppService } from '../app.service';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
export class PrivacyPolicyComponent implements OnInit {
  privacyPolicyDetail: any;
  htmlContent: any;

  constructor(private service: AppService) { }

  ngOnInit(): void {
    this.fetchData();
  }
  fetchData() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchPrivacyPolicy}`;
      this.service.getMethod(URL).then((data: any) => {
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
