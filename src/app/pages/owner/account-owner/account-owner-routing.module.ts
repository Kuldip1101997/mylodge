import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AccountOwnerPage } from './account-owner.page';

const routes: Routes = [
  {
    path: '',
    component: AccountOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountOwnerPageRoutingModule {}
