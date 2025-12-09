import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OrdersOwnerPage } from './orders-owner.page';

const routes: Routes = [
  {
    path: '',
    component: OrdersOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrdersOwnerPageRoutingModule {}
