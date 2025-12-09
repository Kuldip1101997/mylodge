import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { openKkiapayWidget, addKkiapayListener, removeKkiapayListener, } from "kkiapay";
import { ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import { FileOpener, FileOpenerOptions } from '@capacitor-community/file-opener';
import write_blob from 'capacitor-blob-writer'
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Browser } from '@capacitor/browser';

@Component({
  standalone: false,
  selector: 'app-bill-tenant',
  templateUrl: './bill-tenant.page.html',
  styleUrls: ['./bill-tenant.page.scss'],
})
export class BillTenantPage implements OnInit {
  @ViewChild('popover') popover!: HTMLIonPopoverElement;
  currency: any;
  bookingId: any;
  paymentIdData: any = [];
  moment: any = moment;
  mainTotal: any;
  total: any = 0;
  lateFee: any = 0;
  utilitiesFee: any = 0;
  currentMonthData: any;
  userDetail: any;

  billInformationOpen: any = false;
  selectedPaymentIdData: any = {};

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
    private changes: ChangeDetectorRef
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.bookingId = params.bookingId;
      if (this.bookingId) {
        this.getPaymentByBookingId();
      }
    });

    this.currency = this.common.currency;
  }
  private successHandler!: (response: any) => void;

  ngOnInit() {
    // const script = document.createElement('script');
    // script.src = 'https://cdn.kkiapay.me/k.js?v=' + new Date().getTime();

    // document.body.appendChild(script);
    this.successHandler = (response: any) => {
      // console.log("payment success...");
      const id = localStorage.getItem('payId');
      const total = localStorage.getItem('mainTotal')
      // console.log(id)
      if (id) {
        this.updateStatusByPayment(id, total, response.transactionId)
      }
    }
    addKkiapayListener('success', this.successHandler)
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
  }

  ngOnDestroy() {
    removeKkiapayListener('success')
  }

  goBack() {
    this.navCtrl.back();
  }

  updateStatusByPayment(id: any, amount: any, transactionId: any) {
    let data: any = {
      status: "Completed",
      amount,
      transactionId,
    }
    this.common.showLoading();
    this.service.updateStatusByPayment(data, id).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.getPaymentByBookingId();
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  async pay(item: any) {
    try {
      // console.log(item);
      this.currentMonthData = item
      localStorage.setItem('payId', item?._id)
      localStorage.setItem('mainTotal', item?.mainTotal)

      openKkiapayWidget({
        amount: item?.mainTotal,
        api_key: "a6c5a8e093da11ef8a80f39449b4918b",
        sandbox: true,
        // name: 'Tenant',
        // email: 'test@yopmail.com',
        // phone: '97000000'
        // phone: "97000000",
      })
    } catch (err) {
      console.log(err)
    }
  }

  loadAndTriggerKKIPay() {
    const script = document.createElement('script');
    script.src = 'https://cdn.kkiapay.me/k.js?v=' + new Date().getTime();
    script.onload = () => {
      // Once loaded, auto-open the widget
      if (window.openKkiapayWidget) {
        window.openKkiapayWidget({
          amount: 1000,
          key: 'a6c5a8e093da11ef8a80f39449b4918b',
          sandbox: true,
          // callback: (data: any) => {
          //   console.log('✅ Payment Success:', data);
          // },
          // failed_callback: (err: any) => {
          //   console.error('❌ Payment Failed:', err);
          // }
        });
      }
    };
    document.body.appendChild(script);
  }

  async payWithIos(item: any) {
    const amount = 1000;
    const publicKey = 'a6c5a8e093da11ef8a80f39449b4918b';
    const sandbox = true;

    const url = `https://widget-v3.kkiapay.me/?amount=${amount}&key=${publicKey}&sandbox=${sandbox}`;

    await Browser.open({ url });
  }

  getPaymentByBookingId() {
    this.common.showLoading();
    this.service.getPaymentByBookingId(this.bookingId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.paymentIdData = res.data;
        this.changes.detectChanges()
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  chackutilityTotal(item: any) {
    item.utilitiesTotal = item.property.utilities?.reduce(
      (accumulator: any, currentValue: any) => accumulator + Number(currentValue?.fee || 0),
      0,
    );

    item.mainTotal = item.utilitiesTotal + item.property.price + (item?.lateFee || 0)
    return item.mainTotal
  }

  englishpdf(id: any) {
    this.common.showLoading();
    this.service.downloadPdfEnglish(id).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        this.downLoadAndViewPdf(res, id)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  frenchpdf(id: any) {
    this.common.showLoading();
    this.service.downloadPdfFrench(id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.downLoadAndViewPdf(res, id)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }
  async openPDF(fileUri: string) {
    try {
      const fileOpenerOptions: FileOpenerOptions = {
        filePath: fileUri,
        contentType: 'application/pdf',
        openWithDefault: true,
      };
      await FileOpener.open(fileOpenerOptions);
    } catch (e) {
      console.log('Error opening file', e);
    }
  }


  async downLoadAndViewPdf(res: any, id: any) {
    // var blob: any = new Blob([res.body], { type: 'application/pdf' })
    this.common.hideLoading();
    await Filesystem.requestPermissions()
    let name = `bill-${id}.pdf`
    await write_blob({
      path: `/${name}.pdf`,
      directory: Directory.Documents,
      blob: res.body,
      fast_mode: true,
      recursive: true,
    }).then(async (res: any) => {
      Filesystem.getUri({
        path: `/${name}.pdf`,
        directory: Directory.Documents
      }).then(async ({ uri }) => {
        await this.openPDF(uri);
      });
    })
  }

  Close() {
    this.billInformationOpen = false;
  }

  billInformationPopoverOpen(e: Event, item: any) {
    this.popover.event = e;
    this.billInformationOpen = true;
    this.selectedPaymentIdData = item;
  }
}
