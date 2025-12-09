import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-orders-owner',
  templateUrl: './orders-owner.page.html',
  styleUrls: ['./orders-owner.page.scss'],
})
export class OrdersOwnerPage implements OnInit {
  userDetail: any;
  upcommingBookingData: any = [];
  issueOpen: any = false;
  reportIssuesData: any = {};
  reportData: any = {};
  imageData: any;
  rescheduleData: any = {};
  isAlertOpen = false;
  createBooking: any = {
    guest: 1,
    checkindate: "",
    checkoutdate: "",
    rentduedate: "",
  }
  submitted: any = false;
  moment: any = moment;
  currency: any;
  today = new Date().toISOString().split("T")[0];
  selectRentduedate = Array.from({ length: 31 }, (_, index) => index + 1);

  currentdata: any = [];
  limit: any = 10;
  page: any = 1;
  totalPages: any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.currency = this.common.currency;
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    if (this.userDetail?._id) {
      // this.getBookingProperty();
      this.getBookingPropertyByOwnerWeb();
    }
  }

  onReschedule(e: any) {
    console.log(e)
    this.rescheduleData = e;
    this.isAlertOpen = true;
    this.createBooking = {
      guest: this.rescheduleData?.guest,
      checkindate: moment(this.rescheduleData?.checkindate).format("YYYY-MM-DD"),
      checkoutdate: moment(this.rescheduleData?.checkoutdate).format("YYYY-MM-DD"),
      rentduedate: moment(this.rescheduleData?.rentduedate).format("YYYY-MM-DD"),
    }
  }

  onIssue(e: any) {
    this.reportIssuesData = e;
    this.issueOpen = true;

    if (this.reportIssuesData.reportId) {
      this.getReportById()
    }
  }

  getReportById() {
    this.common.showLoading();
    this.service.getReportById(this.reportIssuesData.reportId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.reportData = res?.data;
        res?.data?.image.forEach((element: any) => {
          this.imageData = element;
        });

        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  Close() {
    this.isAlertOpen = false;
  }

  IssuesClose() {
    this.issueOpen = false;
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.totalPages > this.page) {
      this.page = this.page + 1;
      this.getBookingPropertyByOwnerWeb(event)
    } else {
      event.target.complete();
    }
  }

  getBookingPropertyByOwnerWeb(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    if (this.page === 1) {
      this.upcommingBookingData = [];
    }
    this.currentdata = []
    const data = {
      page: this.page,
      limit: this.limit,
    }
    this.service.getBookingPropertyByOwnerWeb(this.userDetail?._id, data).subscribe(
      (res: any) => {
        console.log(res)
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        // this.upcommingBookingData = res.data.data;

        this.totalPages = res.data.pagination.totalPages;
        this.currentdata = res.data.bookings;
        this.upcommingBookingData = this.upcommingBookingData.concat(this.currentdata);
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  // getBookingProperty() {
  //   this.common.showLoading();
  //   this.service.getBookingProperty(this.userDetail?._id).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       this.upcommingBookingData = res.data;
  //       // this.common.presentToaster(res?.message)
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }

  submitIssue() {
    const data = {
      status: "Completed",
    };

    this.common.showLoading();
    this.service.resolveReportId(data, this.reportIssuesData?.reportId).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.success) {
          this.issueOpen = false;
          if (this.userDetail?._id) {
            // this.getBookingProperty();
            this.getBookingPropertyByOwnerWeb();
          }
          if (res?.message) {
            this.common.presentToaster(res?.message);
          }
          if (res?.error?.data.message) {
            this.common.presentToaster(res?.error?.data.message);
          }
        } else if (res?.error?.data.message) {
          this.common.presentToaster(res?.error?.data.message);
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  updateBookingById(createBookingForm: any) {
    if (createBookingForm.form.invalid) {
      this.submitted = true
      return
    }

    // if (this.createBooking?.rentduedate === '') {
    //   this.common.presentToaster("Rent due date is required")
    //   return;
    // }

    const data = {
      guest: this.createBooking?.guest,
      checkindate: this.createBooking?.checkindate,
      checkoutdate: this.createBooking?.checkoutdate,
      // rentduedate: this.createBooking?.rentduedate,
    };

    this.common.showLoading();
    this.service.updateBookingById(data, this.rescheduleData?._id).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false;
          this.createBooking = {
            guest: 1,
            checkindate: "",
            checkoutdate: "",
            // rentduedate: "",
          }
          this.isAlertOpen = false;
          if (this.userDetail?._id) {
            // this.getBookingProperty();
            this.getBookingPropertyByOwnerWeb();
          }
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );

  }
}
