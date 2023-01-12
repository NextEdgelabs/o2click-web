import { Component, OnInit } from '@angular/core';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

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
  userDetails:any;
  constructor(
    private service: AppService,
    private route: Router,
    private toastrService: ToastrService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.services = this.service.getServiceDetailsData();
    if (this.services == null) {
      this.route.navigate(['main/services']);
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
    this.isLoading = true;
    let data = form.value;
    console.log(data);
    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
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
                this.isLoading = false;
                this.showSuccessToaster(res['message'], 'Success');
                this.route.navigate(['main/services']);
              } else {
                this.isLoading = false;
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
    this.toastrService.error(message, title,{
      titleClass: "titleClass",
      messageClass: "messageClass"
    });
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title,{
      titleClass: "titleClass",
      messageClass: "messageClass"
    });
  }
}
