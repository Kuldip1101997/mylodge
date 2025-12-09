import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GuestDetailsPageRoutingModule } from './guest-details-routing.module';

import { GuestDetailsPage } from './guest-details.page';
import { SelectedCountryPageModule } from 'src/app/components/selected-country/selected-country.module';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
// import { NgxPhoneField } from 'ngx-phone-field';
import { StarRatingModule } from 'angular-star-rating';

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
    GuestDetailsPageRoutingModule,
    SelectedCountryPageModule,
    NgxIntlTelInputModule,
    StarRatingModule.forRoot(),
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        //useClass: CustomTranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  declarations: [GuestDetailsPage]
})
export class GuestDetailsPageModule { }
