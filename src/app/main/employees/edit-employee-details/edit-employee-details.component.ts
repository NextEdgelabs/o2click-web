import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-edit-employee-details',
  templateUrl: './edit-employee-details.component.html',
  styleUrls: ['./edit-employee-details.component.scss']
})
export class EditEmployeeDetailsComponent implements OnInit {
  isManager: Boolean = false;
  services: any = [];
  employeeId: any;
  employeeDetails: any = []
  isLoading: Boolean = true;


  lngDropdownSettings: IDropdownSettings = {
    singleSelection: false,
    idField: 'name',
    textField: 'name',
    selectAllText: 'Select All',
    unSelectAllText: 'UnSelect All',
    itemsShowLimit: 5,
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

  constructor(private service: AppService, private _Activatedroute: ActivatedRoute, private route: Router) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.employeeId = this._Activatedroute.snapshot.paramMap.get('id');
    this.getDetails();

  }

  getDetails() {
    this.isLoading = true;
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchEmployeeDetailsWithId + `/${this.employeeId}`}`;
      this.service.getMethod(URL).then((data: any) => {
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
        }
        this.getSerivcesData();
      })

    } catch (err) {
      this.getSerivcesData();
      console.log(err);
    }
  }

  selected(data: any) {
    if (data == 'Manager') {
      this.isManager = true;
    }
    else {
      this.isManager = false;
    }
  }


  getSerivcesData() {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllServices}`;

      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.services = data.result
        }
        this.isLoading = false;
      });

    } catch (err) {
      this.services = [];
      this.isLoading = false;
      console.log(err)
    }
  }

  onSubmit(form: NgForm) {
    try {
      let URL = '';
      var rights: any = [];

      this.selectedRights.forEach((acl: any) => {
        rights.push(acl.name);
      });
      let param = { ...form.value, _id: this.employeeId, accessControlList: JSON.stringify(rights) };
      console.log(param);
      URL = `${API.domain + API.endPoint.updateEmployeeDetails}`;

      this.service.postMethod(param, URL).then((data: any) => {
        // console.log(data)
        form.reset();
        this.route.navigate(['/main/employees']);
      });

    } catch (err) {
      console.log(err)
    }

  }

}
