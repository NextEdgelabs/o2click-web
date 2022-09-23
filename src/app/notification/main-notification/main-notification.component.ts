import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-notification',
  templateUrl: './main-notification.component.html',
  styleUrls: ['./main-notification.component.scss'],
})
export class MainNotificationComponent implements OnInit {
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  constructor(
    public dialogRef: MatDialogRef<MainNotificationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private route : Router
  ) {}

  ngOnInit(): void {}
  close() {
    this.route.navigate(['/main/dashboard'])
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }
}
