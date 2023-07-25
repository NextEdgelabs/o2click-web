import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  NgForm,
  Validators,
} from '@angular/forms';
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
  addEmployee: FormGroup;
  isAddEmployeeLoading: boolean = false;
  listOfServices: any = [];
  selectedServicesList: any;
  submitted: boolean = false;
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
    private formBuilder: FormBuilder,
    private service: AppService,
    private route: Router,
    private toastrService: ToastrService
  ) {
    this.addEmployee = this.formBuilder.group({
      fullName: new FormControl(null, [Validators.required]),
      email: new FormControl('', [Validators.required]),
      phone: new FormControl('', [
        Validators.required,

        Validators.maxLength(10),
        Validators.pattern('^[0-9]*$'),
      ]),
      empAddress: new FormControl('', [Validators.required]),
      employeeType: new FormControl('', [Validators.required]),
      accountHolderName: new FormControl('', [Validators.required]),
      accountNumber: new FormControl('', [Validators.required]),
      bankName: new FormControl('', [Validators.required]),
      IFSCCode: new FormControl('', [Validators.required]),
      upiId: new FormControl('', [Validators.required]),
    });

    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.getSerivcesData();
  }

  backHandler() {
    this.route.navigate(['/main/employees']);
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
  get f() {
    return this.addEmployee.controls;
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

  onSubmit() {
    this.isAddEmployeeLoading = true;
    this.submitted = true;
    if (this.addEmployee.invalid) {
      this.isAddEmployeeLoading = false;
      return;
    }

    var rights: any = [];
    var service: any = [];
    if (this.addEmployee.get('employeeType')?.value == 'Manager') {
      this.selectedRights.forEach((acl: any) => {
        rights.push(acl.name);
      });
      this.selectedServicesList.forEach((acl: any) => {
        service.push(acl._id);
      });
    }

    var formdata = new FormData();

    formdata.set('fileContent', this.selectedFileContent1st);
    formdata.set('fullName', this.addEmployee.get('fullName')?.value);
    formdata.set('email', this.addEmployee.get('email')?.value);
    formdata.set('phone', this.addEmployee.get('phone')?.value);
    formdata.set('empAddress', this.addEmployee.get('empAddress')?.value);
    formdata.set('employeeType', this.addEmployee.get('employeeType')?.value);
    formdata.set('accessControlList', JSON.stringify(rights));
    formdata.set(
      'accountHolderName',
      this.addEmployee.get('accountHolderName')?.value
    );
    formdata.set('accountNumber', this.addEmployee.get('accountNumber')?.value);
    formdata.set('bankName', this.addEmployee.get('bankName')?.value);
    formdata.set('IFSCCode', this.addEmployee.get('IFSCCode')?.value);
    formdata.set('upiId', this.addEmployee.get('upiId')?.value);

    if (this.addEmployee.get('employeeType')?.value == 'Manager') {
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
                // form.reset();
                this.isAddEmployeeLoading = false;
                this.showSuccessToaster(
                  'Employee added successfully',
                  'Success'
                );
                this.route.navigate(['/main/employees']);
              } else {
                this.isAddEmployeeLoading = false;
                this.showWarningToaster(res['message'], 'Warning');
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
