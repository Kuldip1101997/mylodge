import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PropertyDetailsAllOwnerPage } from './property-details-all-owner.page';

const routes: Routes = [
  {
    path: '',
    component: PropertyDetailsAllOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PropertyDetailsAllOwnerPageRoutingModule {}
