import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-services-details',
  templateUrl: './services-details.component.html',
  styleUrls: ['./services-details.component.scss'],
})
export class ServicesDetailsComponent implements OnInit {
  services: any = [];
  isLoading: boolean = false;
  serviceId: any;
  userDetail: any;

  constructor(
    private service: AppService,
    private ActivatedRoute: ActivatedRoute,
    private route: Router
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  backHandler() {
    this.route.navigate(['/main/services']);
  }

  ngOnInit(): void {
    this.serviceId = this.ActivatedRoute.snapshot.paramMap.get('id');
    this.getDetails();
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${
        API.domain + API.endPoint.fetchServiceWithId + `/${this.serviceId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetail['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.services = data.result;
          this.isLoading = false;
        }
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  goToDetails(id: any) {
    this.route.navigate(['/main/services/edit-services', { id: id }]);
  }
}
