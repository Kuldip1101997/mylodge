import { Component, OnInit } from '@angular/core';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { ActivatedRoute } from '@angular/router';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
})
export class ProductDetailsPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  slug: any;
  propertyIdData: any = {};
  currency: any;
  createBooking: any = {
    guest: 1,
    checkindate: "",
    checkoutdate: "",
    // rentduedate: "",
  }
  submitted: any = false;
  today = new Date().toISOString().split("T")[0];
  profileStatus: any = "";
  guestCapacity: any = 0;
  userDetail: any;
  showPrice: any = 0;
  productId: any;
  reviewsData: any = [];
  moment: any = moment;
  isAlertOpen = false;
  bookingType: any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.slug = params.slug;
      this.productId = params.pro_id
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

  ionViewWillEnter() {
    this.getProfile();

    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    const storedFinalPrice = localStorage.getItem("propertyDetail");
    if (storedFinalPrice) {
      this.showPrice = JSON.parse(storedFinalPrice)
    }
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

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.profileStatus = res.data.status;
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

  handleUser(createBookingForm: any) {
    // if (!this.createBooking.checkindate || !this.createBooking.checkoutdate) {
    //   this.common.presentToaster("Please fill in your booking date !");
    //   return;
    // }
    if (createBookingForm.form.invalid) {
      this.submitted = true
      return
    }

    console.log(this.createBooking);

    this.isAlertOpen = false;
    setTimeout(() => {
      console.log(this.createBooking);
      if (this.profileStatus == "Completed") {
        console.log(this.createBooking);
        localStorage.setItem("bookingDetails", JSON.stringify({
          checkindate: this.createBooking.checkindate,
          checkoutdate: this.createBooking.checkoutdate,
          guest: this.createBooking.guest,
          rentduedate: this.propertyIdData.rentduedate,
        }));
        this.navCtrl.navigateForward(['/quote-price'], {
          queryParams: {
            slug: this.propertyIdData?.slug,
            checkindate: this.createBooking.checkindate,
            checkoutdate: this.createBooking.checkoutdate,
            guest: this.createBooking.guest,
            rentduedate: this.propertyIdData.rentduedate,
            propertyId: this.propertyIdData?._id
          },
        });
        localStorage.removeItem("negotiateData");
      } else {
        this.common.presentToaster("Please complete profile");
        this.navCtrl.navigateForward(['/profile'])
      }
    }, 100);
  }

  removeItem() {
    if (this.createBooking.guest > 1) {
      this.createBooking.guest = this.createBooking.guest - 1;
    }
  }

  addItem() {
    if (this.createBooking?.guest < this.guestCapacity) {
      this.createBooking.guest = this.createBooking.guest + 1;
    } else {
      this.common.presentToaster(`The maximum number of guests allowed is ${this.guestCapacity}. Please reduce the number of guests.`);
    }
  }

  createBookingCheckindate() {
    this.createBooking = {
      // rentduedate: "",
    }
  }

  booking(createBookingForm: any) {
    if (createBookingForm.form.invalid) {
      this.submitted = true
      return
    }

    const data = {
      user: this.userDetail?._id,
      property: this.propertyIdData?._id,
      guest: this.createBooking.guest,
      checkindate: this.createBooking.checkindate,
      checkoutdate: this.createBooking.checkoutdate,
      rentduedate: this.propertyIdData.rentduedate,
      price: this.propertyIdData?.price,
      slug: this.propertyIdData?.slug,
      image: this.propertyIdData?.image,
      finalPrice: this.showPrice?.finalPrice || this.propertyIdData?.price,
      negotiatePrice: this.showPrice?.finalPrice || this.propertyIdData?.price,
    };

    localStorage.setItem("bookingDetails", JSON.stringify(data));
    localStorage.removeItem("propertyDetail");
    this.isAlertOpen = false;
    setTimeout(() => {
      this.navCtrl.navigateForward(['/guest-details'], {
        queryParams: { slug: this.propertyIdData?.slug },
      });
    }, 500);

  }

  Close() {
    this.isAlertOpen = false;
    this.submitted = false;
    this.createBooking = {
      guest: 1,
      checkindate: "",
      checkoutdate: "",
      // rentduedate: "",
    }
  }

  openBooking(type: any) {
    this.bookingType = type
    this.isAlertOpen = true;
  }
}
