import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AppService } from './app.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'o2-click-web';
  constructor(private router: Router, public as: AppService) {
    this.as.setSideBarState(window.location.href.split('/'));
  }
}
