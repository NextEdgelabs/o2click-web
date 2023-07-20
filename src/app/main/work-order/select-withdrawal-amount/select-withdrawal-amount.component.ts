import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { API } from '../../../api';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AppService } from 'src/app/app.service';
import { HttpHeaders } from '@angular/common/http';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-select-withdrawal-amount',
  templateUrl: './select-withdrawal-amount.component.html',
  styleUrls: ['./select-withdrawal-amount.component.scss'],
})
export class SelectWithdrawalAmountComponent implements OnInit {
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  userDetail: any;
  value: any;
  withdrawalForm: FormGroup;
  constructor(
    public dialogRef: MatDialogRef<SelectWithdrawalAmountComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private matDialog: MatDialog,
    private formBuilder: FormBuilder,
    private service: AppService
  ) {
    this.withdrawalForm = this.formBuilder.group({
      withdrawal: new FormControl('100', [Validators.required]),
    });
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }

  ngOnInit(): void {
    console.log(this.data.source);
  }

  onChange(event: any) {
    this.withdrawalForm.get('withdrawal')?.setValue(event.target.value);
    this.value = event.target.value;
    console.log(event.target.value);
  }
  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }

  okHandler() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit({
      success: true,
      data: this.withdrawalForm.get('withdrawal')?.value,
    });
  }
}
