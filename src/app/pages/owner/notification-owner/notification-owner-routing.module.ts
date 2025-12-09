import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NotificationOwnerPage } from './notification-owner.page';

const routes: Routes = [
  {
    path: '',
    component: NotificationOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NotificationOwnerPageRoutingModule {}
