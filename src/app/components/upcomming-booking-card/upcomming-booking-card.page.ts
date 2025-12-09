import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CommonService } from 'src/app/common.service';
import * as moment from 'moment';
import { NavController } from '@ionic/angular';
import { ServiceService } from 'src/app/service.service';
import { Browser } from '@capacitor/browser';
import { FileViewer } from "@capacitor/file-viewer";

@Component({
  standalone: false,
  selector: 'app-upcomming-booking-card',
  templateUrl: './upcomming-booking-card.page.html',
  styleUrls: ['./upcomming-booking-card.page.scss'],
})
export class UpcommingBookingCardPage implements OnInit {
  @ViewChild('popover') popover!: HTMLIonPopoverElement;
  @Input() item: any;
  @Output() onReschedule: EventEmitter<any> = new EventEmitter();
  @Output() onReportIssues: EventEmitter<any> = new EventEmitter();
  @Output() onIssue: EventEmitter<any> = new EventEmitter();
  width: any = window.screen.width - 40;
  currency: any;
  moment: any = moment;
  userDetail: any;
  propertyReportData: any = [];
  reportId: any;
  slug: any;
  isOpen = false;

  constructor(
    private common: CommonService,
    private navCtrl: NavController,
    private service: ServiceService,
  ) {
    this.currency = this.common.currency;

    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    this.getAllReport()
  }

  ngOnInit() { }

  Reschedule() {
    this.onReschedule.emit(this.item)
    this.isOpen = false
  }

  ReportIssues(item: any) {
    // this.onReportIssues.emit(this.item);
    this.isOpen = false;
    setTimeout(() => {
      this.navCtrl.navigateForward(['/report-issue-tenant'], {
        queryParams: { bookId: item._id, propertyId: item?.property?._id },
      });
    }, 500);
  }

  chatPage() {
    this.isOpen = false;
    setTimeout(() => {
      if (this.userDetail?.type === 'TANANT') {
        this.navCtrl.navigateForward(['/chat'], {
          queryParams: { bookingId: this.item?._id },
        });
      }
      if (this.userDetail?.type === 'OWNER') {
        this.navCtrl.navigateForward(['/chat-owner'], {
          queryParams: { bookingId: this.item?._id },
        });
      }
    }, 500);
  }

  getDocument() {
    this.isOpen = false;
    this.common.showLoading();
    this.service.getDocument(this.item._id).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.url) {
          await FileViewer.openDocumentFromUrl({
            url: res.url
          });
        } else {
          this.common.presentToaster(res?.error?.message);
        }

        // await Browser.open({ url: res.url });
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.error);
      }
    );
  }

  getAllReport() {
    this.common.showLoading();
    this.service.getAllReport().subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.propertyReportData = res.data;
        this.propertyReportData.forEach((element: any) => {
          if (element.booking === this.item._id && element.status === 'Pending') {
            this.reportId = element._id
          } else {
            this.reportId = ''
          }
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

  issue(propertySlug: any) {
    this.isOpen = false;
    setTimeout(() => {
      this.navCtrl.navigateForward(['/issue-resolved-owner'], {
        queryParams: { bookId: this.item?._id, reportId: this.reportId },
      });
    }, 500);
  }

  presentPopover(e: Event) {
    this.popover.event = e;
    this.isOpen = true;
  }

  ordersDetailsTenant(id: any, product_id: any) {
    this.navCtrl.navigateForward(['/orders-details-tenant'], {
      queryParams: { ord_id: id, product_id },
    });
  }
}
