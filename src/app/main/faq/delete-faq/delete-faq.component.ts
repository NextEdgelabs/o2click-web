import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialog,
} from '@angular/material/dialog';

@Component({
  selector: 'app-delete-faq',
  templateUrl: './delete-faq.component.html',
  styleUrls: ['./delete-faq.component.scss'],
})
export class DeleteFaqComponent implements OnInit {
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(
    public dialogRef: MatDialogRef<DeleteFaqComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private matDialog: MatDialog
  ) {}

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
