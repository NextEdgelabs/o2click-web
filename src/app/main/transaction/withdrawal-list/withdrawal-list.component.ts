import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-withdrawal-list',
  templateUrl: './withdrawal-list.component.html',
  styleUrls: ['./withdrawal-list.component.scss']
})
export class WithdrawalListComponent implements OnInit {
  transactionDetails:any=[
    {
      Sno: '1',
      Name: 'ranjeet',
      Service: 'Consultation',
      Date: '12 july,2022',
      amount: '500',
    },
    {
      Sno: '2',
      Name: 'Aman',
      Service: 'Consultation',
      Date: '4 july,2022',
      amount: '200',
    },
    {
      Sno: '3',
      Name: 'Gourav',
      Service: 'Consultation',
      Date: '30 july,2022',
      amount: '800',
    },
    {
      Sno: '4',
      Name: 'Harshit',
      Service: 'Consultation',
      Date: '1 july,2022',
      amount: '100',
    }
  ]
  constructor(private route: Router) { }

  ngOnInit(): void {
  }

  goSend(){
    this.route.navigate(['main/transaction/withdrawal-details'])
  }
}
