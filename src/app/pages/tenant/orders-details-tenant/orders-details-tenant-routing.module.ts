import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OrdersDetailsTenantPage } from './orders-details-tenant.page';

const routes: Routes = [
  {
    path: '',
    component: OrdersDetailsTenantPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrdersDetailsTenantPageRoutingModule {}
