import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';
import { SearchCountryField, CountryISO, PhoneNumberFormat } from 'ngx-intl-tel-input';

@Component({
  standalone: false,
  selector: 'app-book-with-quote',
  templateUrl: './book-with-quote.page.html',
  styleUrls: ['./book-with-quote.page.scss'],
})
export class BookWithQuotePage implements OnInit {
  separateDialCode = false;
  SearchCountryField = SearchCountryField;
  CountryISO = CountryISO;
  PhoneNumberFormat = PhoneNumberFormat;
  preferredCountries: CountryISO[] = [CountryISO.UnitedStates, CountryISO.UnitedKingdom];

  guestDetails: any = {
    fullName: "",
    email: "",
    country: "+91",
    phone: {
      e164Number: ''
    },
    stayPurpose: "",
    name: "",
    guestEmail: "",
  }
  submitted: any = false;
  verified: any = false;
  isAlertOpen = false;
  currency: any;
  bookingDetails: any = {};
  moment: any = moment;
  userDetail: any;
  quoteId: any;

  showInput: any = false;
  createPropertyBookingOpen = false;
  itiInstance: any;
  @ViewChild('phoneInput') phoneInputRef!: ElementRef;

  reting: any = 0;
  reviewOpen = false;
  reviewsModel: any = {
    description: '',
  }
  negotiateIdData: any = {};

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.quoteId = params.quoteId;
      if (this.quoteId) {
        this.getProfile();
        this.getNegotiateById();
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

    // const bookingDetails = localStorage.getItem('bookingDetails')
    // if (bookingDetails) {
    //   this.bookingDetails = JSON.parse(bookingDetails);
    // }

  }

  async changefieldValue(iti: any) {
    this.itiInstance = iti;
  }

  onPhoneInit(iti: any) {
    this.itiInstance = iti;
  }

  getFormattedPhone(): string | null {
    if (this.itiInstance) {
      // return this.itiInstance.getNumber(intlTelInput.utils?.numberFormat.E164); // or NATIONAL / INTERNATIONAL / RFC3966
    }
    return null;
  }

  createPropertyBookingClose() {
    this.createPropertyBookingOpen = false
  }

  goBack() {
    this.navCtrl.back();
  }

  countryOpen() {
    this.isAlertOpen = true;
  }

  onClose(e: any) {
    this.isAlertOpen = false
  }

  createPropertyBookingOk() {
    this.createPropertyBookingOpen = false;
    this.reviewOpen = true;
    // setTimeout(() => {
    //   this.navCtrl.navigateForward(['/booking-review'], {
    //     queryParams: { slug: this.bookingDetails?.slug },
    //   });
    // }, 500);
  }

  onSubmit(e: any) {
    this.isAlertOpen = false;
    this.guestDetails.country = e.country.dial_code
  }

  createPropertyBooking(guestForm: any) {
    if (guestForm.form.invalid) {
      this.submitted = true
      return
    }

    const data = {
      user: this.bookingDetails?.user?._id,
      tenant: this.userDetail?._id,
      property: this.bookingDetails?.property?._id,
      guest: this.bookingDetails?.guest || 1,
      checkindate: this.bookingDetails?.movein,
      checkoutdate: this.bookingDetails?.moveout,
      rentduedate: this.bookingDetails?.property?.rentduedate,
      negotiatePrice: this.bookingDetails?.owneracceptPrice || this.bookingDetails?.tanantacceptPrice,
      status: "Accepted",
      guestdetails: {
        fullName: this.guestDetails.fullName,
        phone: this.guestDetails?.phone?.e164Number,
        phone_obj: this.guestDetails?.phone,
        // phone: +911234567890,
        email: this.guestDetails.email,
        stayPurpose: this.guestDetails.stayPurpose,
        name: this.guestDetails.name,
        guestEmail: this.guestDetails.guestEmail?.toLocaleLowerCase(),
      }
    };

    this.common.showLoading();
    this.service.createPropertyBooking(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false;
          this.guestDetails = {
            fullName: "",
            email: "",
            phone: "",
            stayPurpose: "",
          }
          this.createPropertyBookingOpen = true;
          // setTimeout(() => {
          //   this.navCtrl.navigateForward(['/booking-review'], {
          //     queryParams: { slug: this.bookingDetails?.slug },
          //   });
          // }, 2000);

        }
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
          this.guestDetails = {
            fullName: res.data.username,
            email: res.data.email,
            phone: res.data.phone_obj,
          }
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

  reviewClose() {
    this.reviewOpen = false;
    setTimeout(() => {
      this.navCtrl.navigateForward('/tabs/home');
    }, 500);
  }

  onRatingChange(e: any) {
    this.reting = e.rating
  }

  createReview(reviewsForm: any) {
    if (reviewsForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.reting === 0) {
      this.common.presentToaster('Rating is required');
      return
    }

    this.reviewClose()

    let data: any = {
      property: this.bookingDetails?.property,
      user: this.userDetail?._id,
      rating: this.reting,
      reviewMessage: this.reviewsModel.description,
    }

    this.common.showLoading();
    this.service.createReview(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false
          this.reviewOpen = false;
          setTimeout(() => {
            this.common.presentToaster(res?.data?.message)
            this.reviewsModel = {
              description: '',
            }
            this.reting = 0;
            this.navCtrl.navigateForward('/tabs/home');
          }, 1000);

          if (res?.error?.data) {
            this.common.presentToaster(res?.error?.data);
          }
        } else if (res?.error?.data) {
          this.common.presentToaster(res?.error?.data);
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );

  }

  getNegotiateById() {
    this.common.showLoading();
    this.service.getNegotiateById(this.quoteId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.bookingDetails = res;
        // this.guestCapacity = res.data.maxGuest;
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
