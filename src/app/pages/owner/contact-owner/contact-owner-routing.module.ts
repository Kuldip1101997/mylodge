import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ContactOwnerPage } from './contact-owner.page';

const routes: Routes = [
  {
    path: '',
    component: ContactOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ContactOwnerPageRoutingModule {}
