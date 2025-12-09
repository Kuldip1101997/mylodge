import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReportIssueTenantPage } from './report-issue-tenant.page';

const routes: Routes = [
  {
    path: '',
    component: ReportIssueTenantPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReportIssueTenantPageRoutingModule {}
