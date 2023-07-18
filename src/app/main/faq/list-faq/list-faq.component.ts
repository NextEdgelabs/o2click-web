import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { AppService } from 'src/app/app.service';
import { DeleteFaqComponent } from '../delete-faq/delete-faq.component';
import { HttpHeaders } from '@angular/common/http';
import { API } from 'src/app/api';
import { AddEditFaqComponent } from '../add-edit-faq/add-edit-faq.component';

@Component({
  selector: 'app-list-faq',
  templateUrl: './list-faq.component.html',
  styleUrls: ['./list-faq.component.scss'],
})
export class ListFaqComponent implements OnInit {
  isLoading: boolean = false;
  searchString: string = '';
  listOfFaqToDisplay: any = [];
  listOfFaq: any = [];
  userDetails: any;
  constructor(
    private service: AppService,
    private matDialog: MatDialog,
    private toastrService: ToastrService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    this.fetchAllFaq();
  }

  async searchFaq(event: any) {
    this.searchString = event.target.value;
    let tempList: any = [];
    this.listOfFaqToDisplay = [...this.listOfFaq];
    if (this.searchString != '') {
      this.listOfFaqToDisplay.forEach((transa: any) => {
        if (
          String(transa['question'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase()) ||
          String(transa['answer'])
            .toLowerCase()
            .includes(String(this.searchString).toLowerCase())
        ) {
          tempList.push(transa);
        }
      });
      this.listOfFaqToDisplay = [...tempList];
    } else {
      this.listOfFaqToDisplay = [...this.listOfFaq];
    }
  }

  fetchAllFaq() {
    this.isLoading = true;
    try {
      let URL = '';
      let param = {
        searchString: this.searchString,
      };
      URL = `${API.domain + API.endPoint.fetchAllFaq}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.listOfFaq = data['result'];
            this.listOfFaqToDisplay = this.listOfFaq;
          }
          this.isLoading = false;
        });
    } catch (err) {
      this.isLoading = false;
      console.log(err);
    }
  }

  addEditFaq(id: any) {
    const dialog = new MatDialogConfig();
    dialog.data = { id };
    dialog.panelClass = 'custom-dialog-container';
    dialog.width = '58.2rem';
    dialog.height = 'fit-content';
    // dialog.maxHeight = '73.6rem';
    let dialogRef = this.matDialog.open(AddEditFaqComponent, dialog);
    dialogRef.updatePosition(dialog.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          this.fetchAllFaq();
        }
      }
    );
  }

  delete(id: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {};
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '66.8rem';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '22rem';
    let dialogRef = this.matDialog.open(DeleteFaqComponent, dialogConfig);
    dialogRef.updatePosition(dialogConfig.position);
    dialogRef.afterClosed().subscribe((result: undefined) => {
      if (result != undefined) {
      }
    });
    dialogRef.componentInstance.closeActivityAtDialog.subscribe(
      async (res: null) => {
        if (res == null) {
          return;
        } else {
          if (res['yes']) {
            this.isLoading = true;
            try {
              let URL = '';
              URL = `${API.domain + API.endPoint.deleteFaq + `/${id}`}}`;
              const httpHeaders = new HttpHeaders({
                Authorization: `Bearer ${this.userDetails['accessToken']}`,
              });
              this.service
                .getMethodWithToken(URL, httpHeaders)
                .then((data: any) => {
                  if (data['success']) {
                    this.showSuccessToaster(
                      'Faq deleted successfully',
                      'Success'
                    );
                    this.fetchAllFaq();
                  }
                });
            } catch (err) {
              this.isLoading = false;
              this.showWarningToaster('Unable to deleted faq', 'Warning');
              console.log(err);
            }
          }
        }
      }
    );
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
