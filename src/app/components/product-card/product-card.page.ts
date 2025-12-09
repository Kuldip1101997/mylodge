import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';

@Component({
  standalone: false,
  selector: 'app-product-card',
  templateUrl: './product-card.page.html',
  styleUrls: ['./product-card.page.scss'],
})
export class ProductCardPage implements OnInit {
  @ViewChild('popover') popover!: HTMLIonPopoverElement;
  @ViewChild('popovers') popovers!: HTMLIonPopoverElement;
  @Input() item: any;
  width: any = window.screen.width - 40;
  currency: any;
  isOpen = false;
  isUtilitiesOpen = false;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
  ) {
    this.currency = this.common.currency;
  }

  ngOnInit() {
  }

  productDetailsPage() {
    this.navCtrl.navigateForward(['/product-details'], {
      queryParams: { slug: this.item?.slug, pro_id: this.item?._id },
    });
  }

  amenitiesPopoverOpen(e: Event) {
    this.popover.event = e;
    this.isOpen = true;
  }

  utilitiesPopoverOpen(e: Event) {
    this.popovers.event = e;
    this.isUtilitiesOpen = true;
  }

}
