import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-property-details-all-owner',
  templateUrl: './property-details-all-owner.page.html',
  styleUrls: ['./property-details-all-owner.page.scss'],
})
export class PropertyDetailsAllOwnerPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  slug: any;
  productId: any;
  propertyIdData: any = {};
  guestCapacity: any = 0;
  reviewsData: any = [];
  moment: any = moment;
  currency: any;
  isAlertOpen = false;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.slug = params.slug;
      this.productId = params.pro_id;
      // if (this.slug) {
      //   this.getPropertyById();
      // }
      if (this.productId) {
        this.getPropertyByIdWithApp();
      }
      if (this.productId) {
        this.getReviews()
      }
    });

    this.currency = this.common.currency;
  }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  // getPropertyById() {
  //   this.common.showLoading();
  //   this.service.getPropertyById(this.slug).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       this.propertyIdData = res.data;
  //       this.guestCapacity = res.data.maxGuest;
  //       // this.common.presentToaster(res?.message)
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }

  getPropertyByIdWithApp() {
    this.common.showLoading();
    this.service.getPropertyByIdWithApp(this.productId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.propertyIdData = res.data;
        this.guestCapacity = res.data.maxGuest;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getReviews() {
    this.common.showLoading();
    this.service.getreviewbyid(this.productId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.reviewsData = res.reviews;
        }
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  handleUser() {
    this.isAlertOpen = false;
    setTimeout(() => {
      this.navCtrl.navigateForward(['/negotiate-price-owner'], {
        queryParams: { slug: this.propertyIdData?.slug, },
      });
    }, 500);
  }

  negotiatePrice() {
    this.isAlertOpen = true;
  }

  Close() {
    this.isAlertOpen = false;
  }
}
