import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-response-upload-file',
  templateUrl: './response-upload-file.component.html',
  styleUrls: ['./response-upload-file.component.scss']
})
export class ResponseUploadFileComponent implements OnInit {
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(public dialogRef: MatDialogRef<ResponseUploadFileComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,) { }

  ngOnInit(): void {
  }

  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }

}
