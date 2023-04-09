import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ToastrService } from 'ngx-toastr';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-add-employees',
  templateUrl: './add-employees.component.html',
  styleUrls: ['./add-employees.component.scss'],
})
export class AddEmployeesComponent implements OnInit {
  isManager: Boolean = false;
  services: any = [];
  isAddEmployeeLoading: boolean = false;
  listOfServices: any = [];
  selectedServicesList: any;
  lngDropdownSettings: IDropdownSettings = {
    singleSelection: false,
    idField: 'name',
    textField: 'name',
    selectAllText: 'Select All',
    unSelectAllText: 'UnSelect All',
    itemsShowLimit: 3,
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
  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;

  constructor(
    private service: AppService,
    private route: Router,
    private toastrService: ToastrService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.getSerivcesData();
  }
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
        }
      });
    } catch (err) {
      this.services = [];
      console.log(err);
    }
  }

  onSubmit(form: NgForm) {
    this.isAddEmployeeLoading = true;
    if (form.form.invalid) {
      this.isAddEmployeeLoading = false;
      return;
    }
    var rights: any = [];

    this.selectedRights.forEach((acl: any) => {
      rights.push(acl.name);
    });

    if (form.value.employeeType == 'Manager') {
      var service: any = [];
      console.log(this.selectedServicesList);
      this.selectedServicesList.forEach((acl: any) => {
        service.push(acl._id);
      });
    }

    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
    formdata.set('fullName', form.value.fullName);
    formdata.set('email', form.value.email);
    formdata.set('phone', form.value.phone);
    formdata.set('empAddress', form.value.empAddress);
    formdata.set('employeeType', form.value.employeeType);
    formdata.set('accessControlList', JSON.stringify(rights));
    formdata.set('accountHolderName', form.value.accountHolderName);
    formdata.set('accountNumber', form.value.accountNumber);
    formdata.set('bankName', form.value.bankName);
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
    const URL = `${API.domain + API.endPoint.addEmployee}`;
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                form.reset();
                this.isAddEmployeeLoading = false;
                this.showSuccessToaster(
                  'Employee added successfully',
                  'Success'
                );
                this.route.navigate(['/main/employees']);
              } else {
                this.isAddEmployeeLoading = false;
                this.showWarningToaster('Unable to add employee', 'Warning');
              }
            });
          }
        })
        .catch((error) => {
          this.isAddEmployeeLoading = false;
          this.showWarningToaster('Unable to add employee', 'Warning');
          console.log('error', error);
        });
      return;
    } catch (error) {
      this.isAddEmployeeLoading = false;
      this.showWarningToaster('Unable to add employee', 'Warning');
    }
  }

  selected(data: any) {
    if (data == 'Manager') {
      this.isManager = true;
    } else {
      this.isManager = false;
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
