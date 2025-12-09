import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-negotiate-price-owner',
  templateUrl: './negotiate-price-owner.page.html',
  styleUrls: ['./negotiate-price-owner.page.scss'],
})
export class NegotiatePriceOwnerPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  slug: any;
  negotiateByProprtyIdData: any = [];
  propertyIdData: any = {};
  isAlertOpen = false;
  currency: any;
  negotiateList: any = {};
  moment: any = moment;
  tenantCounterOffer: any = "";
  userDetail: any;
  quoteYourPrice: any = "";
  isNegotiate: any = true;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.slug = params.slug;
      if (this.slug) {
        this.getPropertyById();
        this.getNegotiateByProprtyId();

      }
    });

    this.currency = this.common.currency;
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  negotiate(item: any) {
    this.isAlertOpen = true;
    this.negotiateList = item;
    this.tenantCounterOffer = item?.tanantAmount;
  }

  Close() {
    this.isAlertOpen = false;
  }

  getPropertyById() {
    this.common.showLoading();
    this.service.getPropertyById(this.slug).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.propertyIdData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getNegotiateByProprtyId() {
    this.common.showLoading();
    this.service.getNegotiateByProprtyId(this.slug).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.negotiateByProprtyIdData = res.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  createNegotiate() {
    if (this.quoteYourPrice === '') {
      this.common.presentToaster("Counter offer is required.");
      return;
    }

    const data = {
      ownerAmount: this.quoteYourPrice,
      propertyId: this.propertyIdData._id,
      userId: this.userDetail?._id,
      status: "Pending",
      id: this.negotiateList._id
    }

    this.common.showLoading();
    this.service.createNegotiate(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.isAlertOpen = false;
        if (this.slug) {
          this.getNegotiateByProprtyId()
        }
        this.isNegotiate = true;
        this.quoteYourPrice = "";
        // localStorage.setItem("negotiateData", JSON.stringify(res?.negotiation));
        // if (res?.message) {
        //   this.common.presentToaster(res?.message);
        // }
        if (res?.error?.message) {
          this.common.presentToaster(res?.error?.message);
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  acceptNegotiation(item: any) {

    const data = {
      propertySlug: this.slug,
      ownerAmount: item?.tanantAmount,
      owneracceptPrice: item?.tanantAmount,
      userId: this.userDetail?._id,
      status: "Accepted",
      id: item._id
    }

    this.common.showLoading();
    this.service.respondNegotiate(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.isAlertOpen = false;
        if (this.slug) {
          this.getNegotiateByProprtyId()
        }
        // this.tenantCounterOffer = "";
        if (res?.error?.message) {
          this.common.presentToaster(res?.error?.message);
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  book(item: any) {
    // console.log(item)
  }
}
