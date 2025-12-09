import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BookWithQuotePageRoutingModule } from './book-with-quote-routing.module';

import { BookWithQuotePage } from './book-with-quote.page';
import { StarRatingModule } from 'angular-star-rating';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BookWithQuotePageRoutingModule,
    StarRatingModule.forRoot(),
    NgxIntlTelInputModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        //useClass: CustomTranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  declarations: [BookWithQuotePage]
})
export class BookWithQuotePageModule { }
