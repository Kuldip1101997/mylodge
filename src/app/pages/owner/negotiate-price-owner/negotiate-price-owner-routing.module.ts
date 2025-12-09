import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NegotiatePriceOwnerPage } from './negotiate-price-owner.page';

const routes: Routes = [
  {
    path: '',
    component: NegotiatePriceOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NegotiatePriceOwnerPageRoutingModule {}
