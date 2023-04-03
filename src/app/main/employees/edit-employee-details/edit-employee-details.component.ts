import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-edit-employee-details',
  templateUrl: './edit-employee-details.component.html',
  styleUrls: ['./edit-employee-details.component.scss'],
})
export class EditEmployeeDetailsComponent implements OnInit {
  isManager: Boolean = false;
  isEditEmployeeLoading: boolean = false;
  listOfServices: any = [];
  selectedServicesList: any = [];
  employeeId: any;
  employeeDetails: any = [];
  isLoading: Boolean = true;
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;

  lngDropdownSettings: IDropdownSettings = {
    singleSelection: false,
    idField: 'name',
    textField: 'name',
    selectAllText: 'Select All',
    unSelectAllText: 'UnSelect All',
    itemsShowLimit: 2,
    allowSearchFilter: true,
  };
  dropdownSettings: any = {
    singleSelection: false,
    idField: '_id',
    textField: 'name',
    selectAllText: 'Select All',
    unSelectAllText: 'UnSelect All',
    itemsShowLimit: 2,
    allowSearchFilter: true,
  };

  listOfRights: any = [
    { name: 'Dashboard' },
    { name: 'Work Orders' },
    { name: 'Inbox' },
    { name: 'Transaction' },
    { name: 'Employees' },
    { name: 'Users' },
    { name: 'Services' },
    { name: 'Banner' },
    { name: 'Settings' },
    // { name: 'CSR' },
  ];
  selectedRights: any = [];
  userDetails: any;

  constructor(
    private service: AppService,
    private _Activatedroute: ActivatedRoute,
    private toastrService: ToastrService,
    private route: Router
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.employeeId = this._Activatedroute.snapshot.paramMap.get('id');
    this.getDetails();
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

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${
        API.domain +
        API.endPoint.fetchEmployeeDetailsWithId +
        `/${this.employeeId}`
      }`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.employeeDetails = data.result;
          if (this.employeeDetails.employeeType == 'Manager') {
            this.isManager = true;
          }
          this.listOfRights.forEach((right: any) => {
            this.employeeDetails.accessControlList.forEach((acl: any) => {
              if (right['name'] == acl) {
                this.selectedRights.push(right);
              }
            });
          });
          console.log(this.selectedRights);
        }
        this.getSerivcesData();
      });
    } catch (err) {
      this.getSerivcesData();
      console.log(err);
    }
  }

  selected(data: any) {
    if (data == 'Manager') {
      this.isManager = true;
    } else {
      this.isManager = false;
    }
  }

  getSerivcesData() {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchServiceforEmployee}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.listOfServices = data.result;
          this.listOfServices.forEach((service: any) => {
            this.employeeDetails.service.forEach((element: any) => {
              if (service['_id'] == element['_id']) {
                this.selectedServicesList.push(service);
              }
            });
            console.log(this.selectedServicesList)
          });
        }
        this.isLoading = false;
      });
    } catch (err) {
      this.listOfServices = [];
      this.isLoading = false;
      console.log(err);
    }
  }

  // onSubmit(form: NgForm) {
  //   try {
  //     let URL = '';
  //     var rights: any = [];

  //     this.selectedRights.forEach((acl: any) => {
  //       rights.push(acl.name);
  //     });
  //     let param = { ...form.value, _id: this.employeeId, accessControlList: JSON.stringify(rights) };
  //     console.log(param);
  //     URL = `${API.domain + API.endPoint.updateEmployeeDetails}`;

  //     this.service.postMethod(param, URL).then((data: any) => {
  //       // console.log(data)
  //       form.reset();
  //       this.route.navigate(['/main/employees']);
  //     });

  //   } catch (err) {
  //     console.log(err)
  //   }

  // }
  onSubmit(form: NgForm) {
    this.isEditEmployeeLoading = true;
    if (form.form.invalid) {
      this.isEditEmployeeLoading = false;
      return;
    }

    var rights: any = [];

    this.selectedRights.forEach((acl: any) => {
      rights.push(acl.name);
    });
    var service: any = [];
    this.selectedServicesList.forEach((acl: any) => {
      service.push(acl._id);
    });
    var formdata = new FormData();
    formdata.set('id', this.employeeId);
    formdata.set(
      'fileContent',
      this.defaultFileContent != null
        ? this.selectedFileContent1st
        : this.employeeDetails['imageUrl']
    );
    formdata.set('fullName', form.value.fullName);
    formdata.set('email', form.value.email);
    formdata.set('phone', form.value.phone);
    formdata.set('empAddress', form.value.empAddress);
    formdata.set('employeeType', form.value.employeeType);
    formdata.set('accessControlList', JSON.stringify(rights));
    formdata.set('accountHolderName', form.value.accountHolderName);
    formdata.set('bankName', form.value.bankName);
    formdata.set('accountNumber', form.value.accountNumber);
    formdata.set('IFSCCode', form.value.IFSCCode);
    formdata.set('upiId', form.value.upiId);

    if (form.value.employeeType == 'Manager') {
      formdata.set('service', JSON.stringify(service));
    }

    var requestOptions: RequestInit = {
      method: 'POST',
      body: formdata,
      redirect: 'follow',
      headers: new Headers({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      }),
    };
    const URL = `${API.domain + API.endPoint.updateEmployeeDetails}`;
    console.log(formdata);
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                form.reset();
                this.isEditEmployeeLoading = false;
                this.showSuccessToaster(
                  'Employee edited successfully',
                  'Success'
                );
                this.route.navigate(['/main/employees']);
              }
            });
          }
        })
        .catch((error) => {
          this.isEditEmployeeLoading = false;
          this.showWarningToaster('Unable to edit employee', 'Warning');
          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isEditEmployeeLoading = false;
      this.showWarningToaster('Unable to edit employee', 'Warning');
      // this.cancel('Error');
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
