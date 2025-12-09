import { Component, OnInit, ViewChild } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-home-owner',
  templateUrl: './home-owner.page.html',
  styleUrls: ['./home-owner.page.scss'],
})
export class HomeOwnerPage implements OnInit {
  @ViewChild('popover') popover!: HTMLIonPopoverElement;
  @ViewChild('popovers') popovers!: HTMLIonPopoverElement;
  propertyData: any = [];
  userDetail: any;
  deletePropertyOpen: any = false;
  deletePropertyId: any;
  currency: any;
  width: any = window.screen.width - 40;

  totalPages: any;
  page: any = 1;
  limit: any = 10;
  currentdata: any = [];

  isOpen = false;
  isUtilitiesOpen = false;
  amenitiesData: any = {};
  utilitiesData: any = {};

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
    this.page = 1;
    this.currentdata = [];
    this.propertyData = [];

    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail);
      this.getPropertyByUserId();
    }
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    // if (this.totalPages > this.page) {
    //   this.page = this.page + 1;
    //   this.getPropertyByUserId(event)
    // } else {
    //   event.target.complete();
    // }

    if (this.currentdata.length === this.limit) {
      this.page = this.page + 1;
      this.getPropertyByUserId(event)
    } else {
      event.target.complete();
    }
  }

  getPropertyByUserId(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    this.currentdata = [];
    const data = {
      page: this.page,
      limit: this.limit,
    }
    this.service.getPropertyByUserId(this.userDetail?._id, data).subscribe(
      (res: any) => {
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        this.totalPages = res.data.totalPages;
        this.currentdata = res?.data?.properties;
        this.propertyData = this.propertyData.concat(this.currentdata);
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  deleteProperty(e: any) {
    this.deletePropertyOpen = true;
    this.deletePropertyId = e
  }

  deletePropertyClose() {
    this.deletePropertyOpen = false;
  }

  getBySlugAndDelete() {
    this.common.showLoading();
    this.service.getBySlugAndDelete(this.deletePropertyId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          this.deletePropertyOpen = false;
          if (this.userDetail?._id) {
            this.getPropertyByUserId();
          }
          this.common.presentToaster(res?.message)
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  productDetailsPage(item: any) {
    this.navCtrl.navigateForward(['/property-details-all-owner'], {
      queryParams: { slug: item?.slug, pro_id: item?._id },
    });
  }

  propertyDetailsOwner() {
    this.navCtrl.navigateForward(['/property-details-owner'])
  }

  editProperty(item: any) {
    this.navCtrl.navigateForward(['/property-details-owner'], {
      queryParams: { slug: item },
    });
  }

  amenitiesPopoverOpen(e: Event, item: any) {
    this.popover.event = e;
    this.isOpen = true;
    this.amenitiesData = item;
  }

  utilitiesPopoverOpen(e: Event, item: any) {
    this.popovers.event = e;
    this.isUtilitiesOpen = true;
    this.utilitiesData = item;
  }
}
