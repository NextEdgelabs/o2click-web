import { formatDate } from '@angular/common';
import { HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-generate-individual-report',
  templateUrl: './generate-individual-report.component.html',
  styleUrls: ['./generate-individual-report.component.scss']
})
export class GenerateIndividualReportComponent {
  userDetails: any;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  isLoading: boolean = false;
  filteredDonor: any;
  isYearly: boolean = false;
  isLifetime: boolean = false;
  isNone: boolean = false;
  isApplyFilterLoading: boolean = false;


  minStartDate: any;
  minEndDate: any;
  maxStartDate: any;
  maxEndDate: any;

  listOfDuration: any = [
    {
      label: 'Past 7 Days',
      days: 7,
    },
    {
      label: 'Past 30 Days',
      days: 30,
    },
    {
      label: 'Past 90 Days',
      days: 90,
    },
    {
      label: 'Custom Range',
      days: 35,
    },
    {
      label: 'All time',
      days: 9999,
    },
  ];
  durationControl = new FormControl('Select Duration', [Validators.required]);
  fileNameControl = new FormControl('', [Validators.required]);
  startDateControl = new FormControl('', [Validators.required]);
  endDateControl = new FormControl('', [Validators.required]);

  generateReportForm: FormGroup = new FormGroup({
    duration: this.durationControl,
    fileName: this.fileNameControl,
    startDate: this.startDateControl,
    endDate: this.endDateControl,
  });

  constructor(
    public service: AppService,
    private toastrService: ToastrService,
    public dialogRef: MatDialogRef<GenerateIndividualReportComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }


  startDateChange(event: any) {
    console.log(event.target.value);
    this.minEndDate = event.target.value;
  }
  endDateChange(event: any) {
    console.log(event.target.value);
    this.maxStartDate = event.target.value;
  }
  onDurationSelectionChange(event: any) {
    console.log(event.target.value);
    let todayDate = new Date();
    let lastEndDate = new Date(
      todayDate.setDate(todayDate.getDate() - event.target.value)
    );
    let lastStartDate = new Date();
    this.minEndDate = formatDate(new Date(lastEndDate), 'yyyy-MM-dd', 'en-US');
    this.maxStartDate = formatDate(
      new Date(lastStartDate),
      'yyyy-MM-dd',
      'en-US'
    );
    this.generateReportForm
      .get('startDate')
      ?.setValue(formatDate(new Date(lastEndDate), 'yyyy-MM-dd', 'en-US'));
    this.generateReportForm
      .get('endDate')
      ?.setValue(formatDate(new Date(lastStartDate), 'yyyy-MM-dd', 'en-US'));
  }
  onItemSelect(item: any) {
    console.log(item);
  }
  onItemDeSelect(item: any) {
    console.log(item);
  }
  onSelectAll(items: any) {
    console.log(items);
  }
  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  async generateReport() {
    this.isLoading = true;
    let URL = '';
    let param: any = {};
    let startDateVal = new Date(
      this.generateReportForm.get('startDate')?.value
    );
    try {


      let startDate = new Date(startDateVal.setHours(0, 0, 0, 0));
      let endDateVal = new Date(this.generateReportForm.get('endDate')?.value);
      let endDate = new Date(endDateVal.setHours(23, 59, 59, 59));
      param = {
        fileName: this.generateReportForm.get('fileName')?.value,
        startDate: startDate,
        endDate: endDate,
        type: this.data['type']
      };


      URL = `${API.domain + API.endPoint.generateIndividualSectionReport}`;


      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      await this.service
        .postMethodWithToken(param, URL, httpHeaders)
        .then((data: any) => {
          if (data['success']) {
            this.isLoading = false;
            this.showSuccessToaster(
              'Report is being generated.It will reflect within few minutes',
              'Please Wait'
            );
            this.dialogRef.close();
            this.closeActivityAtDialog.emit({ result: data['result'] });
          } else {
            this.isLoading = false;
            this.showWarningToaster('Unable to generate report. Try again', 'Warning');
          }
          // this.dialogRef.close();
        });
    } catch (error) {
      this.isLoading = false;
      this.showWarningToaster('Unable to generate report. Try again', 'Warning');

    }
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
