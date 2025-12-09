import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-history-owner',
  templateUrl: './history-owner.page.html',
  styleUrls: ['./history-owner.page.scss'],
})
export class HistoryOwnerPage implements OnInit {
  historyData: any = [];
  width: any = window.screen.width - 40;
  moment: any = moment;
  userDetail: any;

  currentdata: any = [];
  limit: any = 10;
  page: any = 1;
  totalPages: any;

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

    if (this.userDetail?._id) {
      // this.getHistory();
      this.ownerHistoryWeb()
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.totalPages > this.page) {
      this.page = this.page + 1;
      this.ownerHistoryWeb(event)
    } else {
      event.target.complete();
    }
  }

  ownerHistoryWeb(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    if (this.page === 1) {
      this.historyData = [];
    }
    this.currentdata = []
    const data = {
      page: this.page,
      limit: this.limit,
    }
    this.service.ownerHistoryWeb(this.userDetail?._id, data).subscribe(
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
        this.historyData = this.historyData.concat(this.currentdata);
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  // getHistory() {
  //   this.common.showLoading();
  //   this.service.getHistory(this.userDetail?._id).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       this.historyData = res;
  //       // this.common.presentToaster(res?.message)
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }

  ordersDetailsTenant(id: any, product_id: any) {
    this.navCtrl.navigateForward(['/orders-details-tenant'], {
      queryParams: { ord_id: id, product_id },
    });
  }
}
