import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-notification-owner',
  templateUrl: './notification-owner.page.html',
  styleUrls: ['./notification-owner.page.scss'],
})
export class NotificationOwnerPage implements OnInit {
  notificationsData: any = [];
  userDetail: any;
  moment: any = moment;
  selectAllNotification: any = false;
  notificationsId: any = [];
  selectAll: any = [];
  clearAllNotificationsOpen: any = false;
  deleteNotificationOpen: any = false;

  currentdata: any = [];
  limit: any = 10;
  page: any = 1;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    // this.getNotifications();
    this.getNotificationDetailWithApp();
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    console.log(event)
    if (this.currentdata.length === this.limit) {
      this.page = this.page + 1;
      this.getNotificationDetailWithApp(event)
    } else {
      event.target.complete();
    }
  }

  getNotificationDetailWithApp(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    const data = {
      limit: this.limit,
      page: this.page
    }
    this.service.getNotificationDetailWithApp(this.userDetail?._id, data).subscribe(
      (res: any) => {
        console.log(res)
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        this.currentdata = res.data;
        this.notificationsData = this.notificationsData.concat(this.currentdata);
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  clearAllNotificationsClose() {
    this.clearAllNotificationsOpen = false;
  }

  deleteNotificationClose() {
    this.deleteNotificationOpen = false;
  }

  // getNotifications() {
  //   this.common.showLoading();
  //   this.service.getNotifications(this.userDetail?._id).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       this.notificationsData = res.data;
  //       // this.common.presentToaster(res?.message)
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }

  handleSelectAll(e: any) {
    if (e) {
      this.notificationsId = this.notificationsData.map((f: any) => f._id)
    } else {
      this.notificationsId = [];
    }
  }

  handleSelectNotification(e: any) {
    if (this.notificationsId.includes(e)) {
      this.notificationsId = this.notificationsId.filter((f: any) => f != e)
    } else {
      this.notificationsId.push(e)
    }

    if (this.notificationsId.length === this.notificationsData.length) {
      this.selectAllNotification = true
    } else {
      this.selectAllNotification = false
    }
  }

  clearAllNotifications() {
    const data = {
      userId: this.userDetail?._id,
    };
    this.common.showLoading();
    this.service.clearAllNotifications(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.success) {
          this.clearAllNotificationsOpen = false;
          this.common.presentToaster(res?.message)
          if (this.userDetail?._id) {
            // this.getNotifications();
            this.getNotificationDetailWithApp();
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

  deleteNotification() {
    const data = {
      notificationId: this.notificationsId,
      userId: this.userDetail?._id,
    };
    this.common.showLoading();
    this.service.deleteNotification(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.success) {
          this.notificationsId = [];
          this.deleteNotificationOpen = false;
          this.common.presentToaster(res?.message)
          if (this.userDetail?._id) {
            // this.getNotifications();
            this.getNotificationDetailWithApp();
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

  bookingAndNegotiationType(item: any) {
    console.log(item)
    if (item?.type === 'Booking') {
      this.navCtrl.navigateForward(['/orders-details-tenant'], {
        queryParams: { ord_id: item?.booking_id },
      });
    }
    if (item?.type === 'Negotiation') {
      this.navCtrl.navigateForward(['/property-details-all-owner'], {
        queryParams: { pro_id: item?.property_id },
      });
    }
    if (item?.type === 'Report') {
      this.navCtrl.navigateForward(['/issue-resolved-owner'], {
        queryParams: { bookId: item?.booking_id, reportId: item?.report_id },
      });
    }
  }
}
