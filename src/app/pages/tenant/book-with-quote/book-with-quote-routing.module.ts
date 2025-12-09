import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BookWithQuotePage } from './book-with-quote.page';

const routes: Routes = [
  {
    path: '',
    component: BookWithQuotePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BookWithQuotePageRoutingModule {}
