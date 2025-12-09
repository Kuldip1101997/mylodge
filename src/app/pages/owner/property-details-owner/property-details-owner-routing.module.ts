import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PropertyDetailsOwnerPage } from './property-details-owner.page';

const routes: Routes = [
  {
    path: '',
    component: PropertyDetailsOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PropertyDetailsOwnerPageRoutingModule {}
