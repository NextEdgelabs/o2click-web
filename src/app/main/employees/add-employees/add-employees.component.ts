import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { Router } from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';


@Component({
  selector: 'app-add-employees',
  templateUrl: './add-employees.component.html',
  styleUrls: ['./add-employees.component.scss']
})
export class AddEmployeesComponent implements OnInit {
  isManager: Boolean = false;
  services: any = []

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
  constructor(private service: AppService, private route: Router) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);

  }

  ngOnInit(): void {
    this.getSerivcesData();
  }


  getSerivcesData() {
    try {
      let URL = '';

      URL = `${API.domain + API.endPoint.fetchAllServices}`;

      this.service.getMethod(URL).then((data: any) => {
        if (data['success']) {
          this.services = data.result
        }
      });

    } catch (err) {
      this.services = [];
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
      let param = { ...form.value, accessControlList: JSON.stringify(rights) };
      console.log(param);
      URL = `${API.domain + API.endPoint.addEmployee}`;

      this.service.postMethod(param, URL).then((data: any) => {
        // console.log(data)
        form.reset();
        this.route.navigate(['/main/employees']);
      });

    } catch (err) {
      console.log(err)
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

}
