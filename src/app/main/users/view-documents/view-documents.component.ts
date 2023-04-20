import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

@Component({
  selector: 'app-view-documents',
  templateUrl: './view-documents.component.html',
  styleUrls: ['./view-documents.component.scss'],
})
export class ViewDocumentsComponent implements OnInit {
  documents: any = [];
  audios: any = [];
  docView: boolean = false;
  audioView: boolean = false;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(
    public dialogRef: MatDialogRef<ViewDocumentsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private matDialog: MatDialog
  ) {}

  ngOnInit(): void {
    if (this.data.type == 'document') {
      this.docView = true;
      this.audioView = false;
      this.documents = this.data.doc;
    } else {
      this.audioView = true;
      this.docView = false;
      this.audios = this.data.doc;
    }
  }

  view(file: any) {
    window.open(file);
  }
}
