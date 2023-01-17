import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { API } from '../../../api';
import { AppService } from '../../../app.service';
import { Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-past-services-details',
  templateUrl: './past-services-details.component.html',
  styleUrls: ['./past-services-details.component.scss'],
})
export class PastServicesDetailsComponent implements OnInit {
  listOfPastService: any = [];
  isLoading: Boolean = false;

  userDetail: any;
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();

  constructor(
    public dialogRef: MatDialogRef<PastServicesDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: AppService,
    private route: Router
  ) {}

  ngOnInit(): void {}
}
