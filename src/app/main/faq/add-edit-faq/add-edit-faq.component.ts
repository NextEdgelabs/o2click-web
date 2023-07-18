import { HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialog,
} from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { API } from 'src/app/api';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-add-edit-faq',
  templateUrl: './add-edit-faq.component.html',
  styleUrls: ['./add-edit-faq.component.scss'],
})
export class AddEditFaqComponent implements OnInit {
  addEditFaq: FormGroup;
  userDetails: any;
  submitted: boolean = false;
  faqDetails: any;
  isAddEditFaqLoading: boolean = false;
  faqId: any;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(
    public dialogRef: MatDialogRef<AddEditFaqComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private formBuilder: FormBuilder,
    private toastrService: ToastrService,
    private matDialog: MatDialog,
    private service: AppService
  ) {
    this.addEditFaq = this.formBuilder.group({
      question: new FormControl(null, [Validators.required]),
      answer: new FormControl(null, [Validators.required]),
    });
    this.faqId = this.data.id;
    this.userDetails = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    if (this.faqId != null && this.faqId != undefined) {
      this.getDetails();
    }
  }

  get f() {
    return this.addEditFaq.controls;
  }

  getDetails() {
    try {
      let URL = '';
      URL = `${API.domain + API.endPoint.fetchFaqById + `/${this.faqId}`}`;
      const httpHeaders = new HttpHeaders({
        Authorization: `Bearer ${this.userDetails['accessToken']}`,
      });
      this.service.getMethodWithToken(URL, httpHeaders).then((data: any) => {
        if (data['success']) {
          this.faqDetails = data.result;

          this.addEditFaq.get('question')?.setValue(this.faqDetails.question);
          this.addEditFaq.get('answer')?.setValue(this.faqDetails.answer);
        }
      });
    } catch (err) {
      console.log(err);
    }
  }

  onSubmit() {
    try {
      this.submitted = true;
      if (this.addEditFaq.invalid) {
        this.showWarningToaster('Fill all required Fields', 'Warning');
        this.isAddEditFaqLoading = false;
        return;
      }

      this.isAddEditFaqLoading = true;
      var formdata = new FormData();
      console.log(this.addEditFaq);

      if (this.faqId) {
        formdata.set('faqId', this.faqId);
      }

      formdata.set('question', this.addEditFaq.get('question')?.value);
      formdata.set('answer', this.addEditFaq.get('answer')?.value);

      var requestOptions: RequestInit = {
        method: 'POST',
        body: formdata,
        redirect: 'follow',
        headers: new Headers({
          Authorization: `Bearer ${this.userDetails['accessToken']}`,
        }),
      };
      const URL = `${API.domain + API.endPoint.addEditFaq}`;
      try {
        fetch(URL, requestOptions).then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.isAddEditFaqLoading = false;
                this.dialogRef.close();
                this.closeActivityAtDialog.emit({ success: true });
                if (this.faqId) {
                  this.showSuccessToaster('Faq edited successfully', 'Success');
                } else {
                  this.showSuccessToaster('Faq added successfully', 'Success');
                }
              } else {
                this.isAddEditFaqLoading = false;
                if (this.faqId) {
                  this.showWarningToaster('Unable to edit faq', 'Warning');
                } else {
                  this.showWarningToaster('Unable to add faq', 'Warning');
                }
              }
            });
          }
        });
      } catch (error) {
        this.isAddEditFaqLoading = false;
        if (this.faqId) {
          this.showWarningToaster('Unable to edit faq', 'Warning');
        } else {
          this.showWarningToaster('Unable to add faq', 'Warning');
        }
      }
    } catch (error) {
      this.isAddEditFaqLoading = false;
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
