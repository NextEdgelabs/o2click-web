import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ResponseUploadFileComponent } from '../response-upload-file/response-upload-file.component';

@Component({
  selector: 'app-response-confirmation',
  templateUrl: './response-confirmation.component.html',
  styleUrls: ['./response-confirmation.component.scss']
})
export class ResponseConfirmationComponent implements OnInit {

  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(public dialogRef: MatDialogRef<ResponseConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, private matDialog: MatDialog,) { }

  ngOnInit(): void {
    console.log(this.data.source);
  }
  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
  okhandler() {
    this.closeActivityAtDialog.emit({ yes: true });
    this.dialogRef.close();
  }

}
