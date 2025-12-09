import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BillTenantPage } from './bill-tenant.page';

const routes: Routes = [
  {
    path: '',
    component: BillTenantPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BillTenantPageRoutingModule {}
