import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-services',
  templateUrl: './add-services.component.html',
  styleUrls: ['./add-services.component.scss'],
})
export class AddServicesComponent implements OnInit {
  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  userDetails:any;
  defaultFileContent: any;
  constructor(private service: AppService, private route: Router,private toastrService: ToastrService) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {}
  selectFile(event: any) {
    this.selectedFileContent = event.target.files;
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
  onSubmit(form: NgForm) {
    // try {
    //   let param = form.value
    //   const URL = `${API.domain + API.endPoint.addService}`;
    //   this.service.postMethod(param, URL).then((data: any) => {
    //     form.reset();
    //     this.route.navigate(['/main/services'])
    //   });

    // } catch (err) {
    //   console.log(err)
    // }

    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
    formdata.set('name', form.value.name);
    formdata.set('normal', form.value.normal);
    formdata.set('express', form.value.express);
    formdata.set('description', form.value.description);

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
      headers: new Headers({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      }),
    };
    const URL = `${API.domain + API.endPoint.addService}`;
    console.log(formdata);
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.route.navigate(['main/services']);
              }else{
                this.showErrorToaster(res['message'], 'Error');
              }
            });
          }
        })
        .catch((error) => {
          // this.isLoading = false;
          // this.cancel('Error');
          console.log('error', error);
        });
      return;
    } catch (error) {
      // this.isLoading = false;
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
