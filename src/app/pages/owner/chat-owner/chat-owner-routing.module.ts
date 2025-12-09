import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChatOwnerPage } from './chat-owner.page';

const routes: Routes = [
  {
    path: '',
    component: ChatOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChatOwnerPageRoutingModule {}
