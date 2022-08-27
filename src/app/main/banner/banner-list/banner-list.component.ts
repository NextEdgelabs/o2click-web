import { Component, OnInit } from '@angular/core';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-banner-list',
  templateUrl: './banner-list.component.html',
  styleUrls: ['./banner-list.component.scss']
})
export class BannerListComponent implements OnInit {
  isLoading: Boolean = false;
  banners: any = [];
  constructor(private service: AppService,private route: Router) { }

  ngOnInit(): void {
    this.fetchBanners() 
  }
  fetchBanners() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchBanners}`;

      this.service.getMethod(URL).then((data: any) => {
        console.log(data)
        if (data['success']) {
          this.isLoading = false;
          this.banners = data.result;
          this.banners.reverse();
        }
      });

    } catch (err) {
      this.isLoading = false;
      console.log(err)
    }
  }
  
  onchange(value: any, info: any) {
    let status: any
    if (value._checked == false) {
      status = true;
    }
    else {
      status = false;   
    }
    let param = {
      status: status,
      id: info._id
    }
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.updateBannerStatus}`;

      this.service.postMethod(param, URL).then((data: any) => {
        if (data['success']) {
        }
      });

    } catch (err) {
      console.log(err)
    }
  }


  goToDetails(info: any){
    this.route.navigate(['main/banner/banner-update', { id: info._id }])
  }

}
