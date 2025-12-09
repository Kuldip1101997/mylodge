import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IssueResolvedOwnerPage } from './issue-resolved-owner.page';

const routes: Routes = [
  {
    path: '',
    component: IssueResolvedOwnerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IssueResolvedOwnerPageRoutingModule {}
