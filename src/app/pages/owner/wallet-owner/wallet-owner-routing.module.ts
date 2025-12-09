import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WalletOwnerPage } from './wallet-owner.page';

const routes: Routes = [
  {
    path: '',
    component: WalletOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WalletOwnerPageRoutingModule {}
