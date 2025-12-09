import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PropertyBookingOwnerPage } from './property-booking-owner.page';

const routes: Routes = [
  {
    path: '',
    component: PropertyBookingOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PropertyBookingOwnerPageRoutingModule {}
