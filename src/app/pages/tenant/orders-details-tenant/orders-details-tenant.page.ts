import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-orders-details-tenant',
  templateUrl: './orders-details-tenant.page.html',
  styleUrls: ['./orders-details-tenant.page.scss'],
})
export class OrdersDetailsTenantPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  ordersId: any;
  productId: any;
  mainProductIdData: any = {};
  currency: any;
  moment: any = moment;
  paymentIdData: any = [];

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.ordersId = params.ord_id;
      this.productId = params.product_id
    });

    this.currency = this.common.currency;
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getPropertyRequest()
  }

  goBack() {
    this.navCtrl.back();
  }

  getPropertyRequest() {
    this.common.showLoading();
    this.service.getPropertyRequest(this.ordersId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.mainProductIdData = res.data;
        this.getPaymentByBookingId(res.data._id)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  myBill(id: any) {
    this.navCtrl.navigateForward(['/bill-tenant'], {
      queryParams: { bookingId: id, },
    });
  }

  chackutilityTotal(item: any) {
    item.utilitiesTotal = item.property?.utilities?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.fee || 0),
      0,
    );

    item.mainTotal = item.utilitiesTotal + item.property?.price
    return item.mainTotal
  }

  getPaymentByBookingId(id: any) {
    this.common.showLoading();
    this.service.getPaymentByBookingId(id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.paymentIdData = res.data;
        // this.changes.detectChanges()
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

}
