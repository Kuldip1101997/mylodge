import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SelectedCountryPageRoutingModule } from './selected-country-routing.module';

import { SelectedCountryPage } from './selected-country.page';
import { SelectDropDownModule } from 'ngx-select-dropdown';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectedCountryPageRoutingModule,
    SelectDropDownModule
  ],
  declarations: [SelectedCountryPage],
  exports: [SelectedCountryPage],
})
export class SelectedCountryPageModule { }
