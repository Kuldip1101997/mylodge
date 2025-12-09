import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SelectedCountryPage } from './selected-country.page';

const routes: Routes = [
  {
    path: '',
    component: SelectedCountryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SelectedCountryPageRoutingModule {}
