import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgForm } from '@angular/forms';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-banner-details',
  templateUrl: './banner-details.component.html',
  styleUrls: ['./banner-details.component.scss']
})
export class BannerDetailsComponent implements OnInit {
  isButtonClicked: Boolean = false;
  isupdatevisible: Boolean = true;
  isLoading: Boolean = false;
  path:any;
  link:any ;
  bannerId: any;
  banner: any = [];
  paths: any = [];

  isUpdateClicked: Boolean = false;
  isAddClicked: Boolean = false;
  isAddvisible: Boolean = true;
  selectedFileContent: any = [];

  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;
  constructor(private _Activatedroute: ActivatedRoute, private service: AppService, private toastrService: ToastrService, private route: Router) { }

  ngOnInit(): void {
    this.bannerId = this._Activatedroute.snapshot.paramMap.get('id');
    this.fetchBannerWithId();
    this.fetchBannerPath();
  }

  updateClicked() {
    this.isButtonClicked = true;
    this.isupdatevisible = false;
    this.isAddvisible = false;
    this.isUpdateClicked = true;
   
  }

  cancel() {
    this.isUpdateClicked = false;
    this.isButtonClicked = false;
    this.isAddClicked = false;
    this.isupdatevisible = true;
    this.isAddvisible = true;
    this.defaultFileContent = ''
    this.selectedFileContent1st = null
  }

  selectFile(event: any) {
    // this.selectedFileContent = event.target.files;
    this.selectedFileContent1st = event.target.files[0];
    console.log(this.selectedFileContent1st);
    this.selectedFileContentName = this.selectedFileContent1st['name'];
    this.selectedFileContentExtension = String(this.selectedFileContent1st['name']).split('.')[String(this.selectedFileContent1st['name']).split('.').length - 1];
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
        id: this.bannerId
      }
      URL = `${API.domain + API.endPoint.fetchBannerWithId}`;

      this.service.postMethod(param, URL).then((data: any) => {
        console.log(data)
        if (data['success']) {
          this.banner = data.result;
          this.link = data.result['link'];
        }
      });

    } catch (err) {
      this.isLoading = false;
      console.log(err)
    }
  }


  fetchBannerPath() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchBannersPath}`;

      this.service.getMethod(URL).then((data: any) => {

        if (data['success']) {
          this.isLoading = false;


          data.result.forEach((element: any) => {
            this.paths = element.value
            element['paths'] = this.paths
          })
        }
        console.log(this.paths)
      });

    } catch (err) {
      this.isLoading = false;
      console.log(err)
    }
  }


  selected(data:any){
    this.path = data;
  }
  updateBanner() {
    this.isLoading = true;
    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
    formdata.set('link', this.link);
    formdata.set('path', this.path)
    formdata.set('id', this.bannerId);

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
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
                this.isLoading = false
                this.showSuccessToaster(res['message'], 'Success');
                this.route.navigate(['main/banner']);
                this.isButtonClicked = false;
                this.isupdatevisible = true;
                this.isAddvisible = true;
                this.isUpdateClicked = false;
              }
              else {
                this.isLoading = false
                this.showErrorToaster(res['message'], 'Error');
              }
            });
          }
        })
        .catch((error) => {
          this.isLoading = false;
          // this.cancel('Error');
          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isLoading = false;
      // this.cancel('Error');
    }

  }


  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title);
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title);
  }
}
