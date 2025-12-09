import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OrdersOwnerPageRoutingModule } from './orders-owner-routing.module';

import { OrdersOwnerPage } from './orders-owner.page';
import { UpcommingBookingCardPageModule } from 'src/app/components/upcomming-booking-card/upcomming-booking-card.module';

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
    OrdersOwnerPageRoutingModule,
    UpcommingBookingCardPageModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        //useClass: CustomTranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  declarations: [OrdersOwnerPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class OrdersOwnerPageModule { }
