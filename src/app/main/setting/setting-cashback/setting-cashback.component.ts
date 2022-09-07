import { Component, OnInit } from '@angular/core';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-setting-cashback',
  templateUrl: './setting-cashback.component.html',
  styleUrls: ['./setting-cashback.component.scss'],
})
export class SettingCashbackComponent implements OnInit {
  isEditClicked: Boolean = false;
  info:any = []
  constructor(private service:AppService) {}

  ngOnInit(): void {
    this.fetchCashBackDetails();
  }
  editClick() {
    this.isEditClicked = true;
  }
  cancel() {
    this.isEditClicked = false;
  }

  fetchCashBackDetails() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchCashbackInfo}`;
      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.info = data['result'];
        }
      });
    } catch (err) {
      console.log(err);
    }
  }
}
