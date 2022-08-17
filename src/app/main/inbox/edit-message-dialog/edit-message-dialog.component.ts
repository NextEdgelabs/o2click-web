import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-edit-message-dialog',
  templateUrl: './edit-message-dialog.component.html',
  styleUrls: ['./edit-message-dialog.component.scss']
})
export class EditMessageDialogComponent implements OnInit {
  editMessage:any;
  isLoading:Boolean = false
  constructor() { }

  ngOnInit(): void {
  }
  editMessageContent(){

  }
  close(){

  }
}
