import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-services-edit-details',
  templateUrl: './services-edit-details.component.html',
  styleUrls: ['./services-edit-details.component.scss'],
})
export class ServicesEditDetailsComponent implements OnInit {
  services: any;
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;
  isLoading: boolean = false;
  isEditServiceLoading: boolean = false;
  userDetails: any;
  serviceId: any;
  constructor(
    private service: AppService,
    private route: Router,
    private toastrService: ToastrService,
    private ActivatedRoute: ActivatedRoute
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.serviceId = this.ActivatedRoute.snapshot.paramMap.get('id');
    this.getDetails();
  }

  backHandler() {
    this.route.navigate(['/main/services']);
  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${
        API.domain + API.endPoint.fetchServiceWithId + `/${this.serviceId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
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

  // onSubmit(form:NgForm){
  //   let data = form.value;
  //   let param = {
  //     _id: this.services._id,
  //     name: data.name,
  //     price : {
  //      normal : data.normal,
  //      express : data.express
  //     },
  //     createdAt: data.createdAt,
  //     description: data.description,
  //   }
  //   console.log(param)
  //   const URL = `${API.domain + API.endPoint.updateService}`;
  //   this.service.postMethod(param, URL).then((data: any) => {
  //      if(data['success']){
  //       this.route.navigate(['/main/services'])
  //      }
  //   });
  //   form.reset();

  // }

  onSubmit(form: NgForm) {
    this.isEditServiceLoading = true;
    let data = form.value;
    console.log(data);
    var formdata = new FormData();

    formdata.set(
      'fileContent',
      this.defaultFileContent != null
        ? this.selectedFileContent1st
        : this.services['imageUrl']
    );
    formdata.set('name', data.name);
    formdata.set('description', data.description);
    formdata.set('createdAt', data.createdAt);
    formdata.set('normal', data.normal);
    formdata.set('express', data.express);
    formdata.set('id', this.services._id);

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
      headers: new Headers({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      }),
    };
    const URL = `${API.domain + API.endPoint.updateService}`;
    console.log(formdata);
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.isEditServiceLoading = false;
                this.showSuccessToaster(
                  'Service edited successfully',
                  'Success'
                );
                this.route.navigate(['main/services']);
              } else {
                this.isEditServiceLoading = false;
                this.showWarningToaster('Unable to edit service', 'Warning');
              }
            });
          }
        })
        .catch((error) => {
          this.isEditServiceLoading = false;
          this.showWarningToaster('Unable to edit service', 'Warning');

          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isEditServiceLoading = false;
      this.showWarningToaster('Unable to edit service', 'Warning');
    }
  }

  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title, {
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

  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
