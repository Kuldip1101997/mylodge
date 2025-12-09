import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-quote-price',
  templateUrl: './quote-price.page.html',
  styleUrls: ['./quote-price.page.scss'],
})
export class QuotePricePage implements OnInit {
  @ViewChild('popover') popover!: HTMLIonPopoverElement;
  @ViewChild('popovers') popovers!: HTMLIonPopoverElement;
  slug: any;
  checkindate: any;
  checkoutdate: any;
  propertyIdData: any = {};
  width: any = window.screen.width - 40;
  propertyDetailList: any;
  propertyImage: any;
  isAlertOpen = false;
  priceModel: any = {
    tanantAmount: "",
  }
  submitted: any = false;
  userDetail: any;
  bookingDate: any;
  negotiateData: any = [];
  currency: any;
  moment: any = moment;
  isNegotiate: any = true;

  isNegotiateOpen = false;
  createBooking: any = {
    guest: 1,
    checkindate: "",
    checkoutdate: "",
    tanantAmount: "",
  }
  guestCapacity: any = 0;
  today = new Date().toISOString().split("T")[0];
  propertyIds: any;
  addButton: any;
  selectedNegotiate: any;
  isOpen = false;
  isUtilitiesOpen = false;
  amenitiesData: any = [];
  utilitiesData: any = [];

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      console.log(params);

      this.slug = params.slug;
      this.checkindate = params.checkindate;
      this.checkoutdate = params.checkoutdate;
      this.propertyIds = params.propertyId;
      if (this.slug) {
        this.getPropertyById();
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

    const storedFinalPrice = localStorage.getItem("propertyDetail");
    if (storedFinalPrice) {
      this.propertyDetailList = JSON.parse(storedFinalPrice)
    }

    const bookingDetails = localStorage.getItem('bookingDetails')
    if (bookingDetails) {
      this.bookingDate = JSON.parse(bookingDetails)
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  getPropertyById() {
    this.common.showLoading();
    this.service.getPropertyById(this.slug).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          this.propertyIdData = res.data;
          this.propertyImage = res.data.image[0];
          this.guestCapacity = res.data.maxGuest;
          if (res?.data?._id) {
            this.getNegotiateByUserIdTanant()
          }
          // this.common.presentToaster(res?.message)
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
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

  filterPage(item: any) {
    this.isAlertOpen = true;
    this.selectedNegotiate = item;
    this.priceModel.tanantAmount = item?.tanantAmount;
  }

  Close() {
    this.isAlertOpen = false;
  }

  negotiateClose() {
    this.isNegotiateOpen = false;
  }

  createNegotiate(priceForm: any) {
    if (priceForm.form.invalid) {
      this.submitted = true
      return
    }
    const data = {
      userId: this.userDetail?._id,
      movein: this.bookingDate?.checkindate,
      moveout: this.bookingDate?.checkoutdate,
      tanantAmount: this.priceModel.tanantAmount,
      propertyId: this.propertyIdData?._id,
      status: "Pending",
      guest: this.bookingDate?.guest
    }

    this.common.showLoading();
    this.service.createNegotiate(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.submitted = false;
        this.isAlertOpen = false;
        if (this.propertyIdData?._id) {
          this.getNegotiateByUserIdTanant()
        }
        this.isNegotiate = true;
        this.priceModel = {
          tanantAmount: "",
        }
        localStorage.setItem("negotiateData", JSON.stringify(res?.negotiation));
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

  createNegotiateList(createBookingForm: any) {
    if (createBookingForm.form.invalid) {
      this.submitted = true
      return
    }
    const data = {
      userId: this.userDetail?._id,
      movein: this.createBooking?.checkindate,
      moveout: this.createBooking?.checkoutdate,
      guest: this.createBooking?.guest,
      tanantAmount: this.createBooking.tanantAmount,
      propertyId: this.propertyIds,
      status: "Pending",
    }

    this.common.showLoading();
    this.service.createNegotiate(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.submitted = false;
        this.isNegotiateOpen = false;
        this.createBooking = {
          guest: 1,
          checkindate: "",
          checkoutdate: "",
          tanantAmount: "",
        }
        if (this.propertyIdData?._id) {
          this.getNegotiateByUserIdTanant()
        }
        this.isNegotiate = true;
        this.priceModel = {
          tanantAmount: "",
        }
        localStorage.setItem("negotiateData", JSON.stringify(res?.negotiation));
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

  getNegotiateByUserIdTanant() {
    this.common.showLoading();
    this.service.getNegotiateByUserIdTanant(this.propertyIdData?._id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.negotiateData = res.data;
        this.addButton = this.negotiateData.find((f: any) => f.status === 'Pending');
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  getNegotiateByUpdateStatusTanant(negotiateId: any) {
    this.common.showLoading();
    this.service.getNegotiateByUpdateStatusTanant(negotiateId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (this.propertyIdData?._id) {
          this.getNegotiateByUserIdTanant()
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

  acceptNegotiation(item: any) {
    if (!item?.ownerAmount) {
      this.common.presentToaster("Owner amount is not valid. Cannot accept negotiation.");
      return;
    }

    const data = {
      propertySlug: this.slug,
      ownerAmount: item?.ownerAmount,
      tanantAmount: item?.tanantAmount,
      owneracceptPrice: item?.status == "Accepted" && item?.tanantAmount,
      tanantacceptPrice: item?.status == "Pending" && item?.ownerAmount,
      status: "Completed",
      userId: this.userDetail?._id,
      id: item?._id,
    }

    this.common.showLoading();
    this.service.respondNegotiate(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.isAlertOpen = false;
        this.booking(item);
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

  booking(item: any) {
    this.isAlertOpen = false;

    const data = {
      user: this.userDetail?._id,
      property: item?.property,
      guest: item?.guest,
      checkindate: item?.movein,
      checkoutdate: item?.moveout,
      price: this.propertyIdData?.price,
      slug: this.propertyIdData?.slug,
      image: this.propertyIdData?.image,
      finalPrice: item?.owneracceptPrice,
      negotiatePrice: item?.owneracceptPrice,
    };

    setTimeout(() => {
      localStorage.removeItem("propertyDetail");
      this.navCtrl.navigateForward(['/book-with-quote'], {
        queryParams: { quoteId: item?._id },
      });
    }, 500);

  }

  amenitiesPopoverOpen(e: Event, item: any) {
    this.popover.event = e;
    this.isOpen = true;
    this.amenitiesData = item?.amenities;
  }

  utilitiesPopoverOpen(e: Event, item: any) {
    this.popovers.event = e;
    this.isUtilitiesOpen = true;
    this.utilitiesData = item?.utilities;
  }
}
