import { formatDate } from '@angular/common';
import { HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormControl, Validators, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-file-name-dialog',
  templateUrl: './file-name-dialog.component.html',
  styleUrls: ['./file-name-dialog.component.scss']
})
export class FileNameDialogComponent {
  userDetails: any;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  isLoading: boolean = false;
  filteredDonor: any;
  isYearly: boolean = false;
  isLifetime: boolean = false;
  isNone: boolean = false;
  isApplyFilterLoading: boolean = false;

  fileNameControl = new FormControl('', [Validators.required]);

  generateReportForm: FormGroup = new FormGroup({
    fileName: this.fileNameControl,
  });

  constructor(
    public service: AppService,
    private toastrService: ToastrService,
    public dialogRef: MatDialogRef<FileNameDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }


  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  async generateReport() {
    if (this.generateReportForm.get('fileName')?.value == null || this.generateReportForm.get('fileName')?.value == undefined || this.generateReportForm.get('fileName')?.value == '') {
      return;
    }
    this.dialogRef.close();
    this.closeActivityAtDialog.emit({ fileName: this.generateReportForm.get('fileName')?.value, });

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
