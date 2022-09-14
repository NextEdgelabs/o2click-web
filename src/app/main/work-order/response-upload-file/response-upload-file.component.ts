import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { API } from '../../../api';
import { AppService } from 'src/app/app.service';
import { ResponseConfirmationComponent } from '../response-confirmation/response-confirmation.component';

@Component({
  selector: 'app-response-upload-file',
  templateUrl: './response-upload-file.component.html',
  styleUrls: ['./response-upload-file.component.scss'],
})
export class ResponseUploadFileComponent implements OnInit {
  isLoading: Boolean = false;
  text: string = '';

  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;

  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  userDetail: any;
  constructor(
    public dialogRef: MatDialogRef<ResponseUploadFileComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private matDialog: MatDialog,
    private service: AppService
  ) {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {}

  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  selectImage(event: any) {
    let input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
  }

  displayAttachedFile(event: any) {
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

  confirmationDialog() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit({ yes: true });
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = { source: this.data.source };
    console.log(dialogConfig.data);
    dialogConfig.panelClass = 'custom-dialog-container';
    dialogConfig.width = '66.8rem';
    dialogConfig.maxWidth = '60vw';
    dialogConfig.maxHeight = '22rem';
    let dialogRef = this.matDialog.open(
      ResponseConfirmationComponent,
      dialogConfig
    );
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
          console.log(res);
          if (res['yes']) {
            //API call
            var formdata = new FormData();

            if (this.selectedFileContent.length > 0) {
              for (
                let index = 0;
                index < this.selectedFileContent.length;
                index++
              ) {
                const element = this.selectedFileContent[index];
                formdata.set(`fileContent-${index + 1}`, element);
                console.log(element);
              }
            }

            formdata.set('text', this.text);
            formdata.set('workOrderId', this.data.source);

            var requestOptions: RequestInit = {
              method: 'POST',
              body: formdata,
              redirect: 'follow',
              headers: new Headers({
                Authorization: `Bearer ${this.userDetail['accessToken']}`,
              }),
            };
            const URL = `${API.domain + API.endPoint.setCompletedResponse}`;
            console.log(formdata);
            try {
              fetch(URL, requestOptions)
                .then((result) => {
                  if (result) {
                    let data = result.json();
                    data.then((res) => {
                      if (res['success']) {
                        this.closeActivityAtDialog.emit({
                          result: true,
                          data: res.customerServiceStatus,
                        });

                        dialogRef.close();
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
        }
      }
    );
  }
}
