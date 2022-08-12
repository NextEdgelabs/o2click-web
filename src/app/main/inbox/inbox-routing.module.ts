import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InboxMainComponent } from './inbox-main/inbox-main.component';






const routes: Routes = [

    {
        path: '',
        component: InboxMainComponent
    },
    { path: '', pathMatch: 'full', redirectTo: 'main/inbox' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InboxRoutingModule { }
