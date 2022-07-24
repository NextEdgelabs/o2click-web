import { ThisReceiver } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {

  windowRef: any;

  loginForm: FormGroup = new FormGroup({
    mobileNo: new FormControl('', [Validators.required]),
  });
  constructor(private route:Router) { }

  ngOnInit(): void {
    
  }
  goToDashboard(){
    this.route.navigate(['/main/dashboard']);
  }

}
