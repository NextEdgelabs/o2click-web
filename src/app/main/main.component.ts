import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppService } from '../app.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {

  constructor(
    public as: AppService,
    public routes: ActivatedRoute,
    private router: Router
  ) { }
  userDetail: any;
  ngOnInit(): void {
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
    if (this.userDetail == null) {
      this.router.navigate(['/auth/login']);

    }
  }

}
