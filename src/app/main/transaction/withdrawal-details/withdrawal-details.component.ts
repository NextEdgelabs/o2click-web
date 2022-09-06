import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-withdrawal-details',
  templateUrl: './withdrawal-details.component.html',
  styleUrls: ['./withdrawal-details.component.scss'],
})
export class WithdrawalDetailsComponent implements OnInit {
  id: any;
  details: any = [];
  constructor(
    private _Activatedroute: ActivatedRoute,
    private service: AppService,
    private route: Router
  ) {}

  ngOnInit(): void {
    this.id = this._Activatedroute.snapshot.paramMap.get('id');
    this.getDetailsWithId();
  }
  getDetailsWithId() {
    try {
      let URL = '';
      let param = {
        id: this.id,
      };

      URL = `${API.domain + API.endPoint.fetchWithdrawalWithId}`;

      this.service.postMethod(param, URL).then((res: any) => {
        if (res['success']) {
          this.details = res['result'];
        }
      });
    } catch (err) {
      console.log(err);
    }
  }
}
