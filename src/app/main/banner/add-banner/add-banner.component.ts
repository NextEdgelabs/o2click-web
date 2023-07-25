import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-add-banner',
  templateUrl: './add-banner.component.html',
  styleUrls: ['./add-banner.component.scss'],
})
export class AddBannerComponent implements OnInit {
  isLoading: Boolean = false;
  isAddBannerLoading: Boolean = false;
  bannerId: any;
  banner: any = [];
  paths: any = [];
  path: string = '';
  link: string = '';

  selectedFileContent: any = [];

  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;
  userDetails: any;
  constructor(
    private _Activatedroute: ActivatedRoute,
    private service: AppService,
    private toastrService: ToastrService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchBannerPath();
  }

  backHandler() {
    this.route.navigate(['/main/banner']);
  }

  cancel() {
    this.route.navigate(['main/banner']);
  }

  selected(data: any) {
    this.path = data;
  }

  selectFile(event: any) {
    // this.selectedFileContent = event.target.files;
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
  }

  onSubmit(f: any) {
    this.isAddBannerLoading = true;
    if (f.form.invalid) {
      this.isAddBannerLoading = false;
      return;
    }

    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
    if (f.value.externalLinkOrPath == 'externalLink') {
      formdata.set('link', this.link);
    }
    if (f.value.externalLinkOrPath == 'path') {
      formdata.set('path', this.path);
    }

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
      headers: new Headers({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      }),
    };
    const URL = `${API.domain + API.endPoint.addBannner}`;
    console.log(formdata);
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.isAddBannerLoading = false;
                this.showSuccessToaster(res['message'], 'Success');
                this.route.navigate(['main/banner']);
              } else {
                this.isAddBannerLoading = false;
                this.showWarningToaster('Unable to create banner', 'Warning');
              }
            });
          }
        })
        .catch((error) => {
          this.isAddBannerLoading = false;
          this.showWarningToaster('Unable to create banner', 'Warning');
          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isAddBannerLoading = false;
      this.showWarningToaster('Unable to create banner', 'Warning');
    }
  }

  fetchBannerPath() {
    this.isLoading = true;
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchBannersPath}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.isLoading = false;

          data.result.forEach((element: any) => {
            this.paths = element.value;
            element['paths'] = this.paths;
          });
        }
        console.log(this.paths);
      });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
