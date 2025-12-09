import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MyRequestOwnerPage } from './my-request-owner.page';

const routes: Routes = [
  {
    path: '',
    component: MyRequestOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyRequestOwnerPageRoutingModule {}
