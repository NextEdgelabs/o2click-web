import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from 
'@angular/platform-browser/animations';
import { MatTabsModule } from '@angular/material/tabs';
import {MainModule} from './main/main.module'
import { ChartsModule } from 'ng2-charts';


import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { ToastrModule } from 'ngx-toastr';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
@NgModule({
  declarations: [
    AppComponent,
    PageNotFoundComponent,
    PrivacyPolicyComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatTabsModule,
    MainModule,
    ChartsModule,
    ToastrModule.forRoot(),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
