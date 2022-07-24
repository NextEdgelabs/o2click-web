import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';
import { OtpVerifyPageComponent } from './otp-verify-page/otp-verify-page.component';

const routes: Routes = [
  {
    path: 'login',
    component: LoginPageComponent
  },
  {
    path: 'verify-otp',
    component: OtpVerifyPageComponent
  },
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthenticationRoutingModule { }
