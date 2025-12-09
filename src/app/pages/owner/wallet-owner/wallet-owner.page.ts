import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-wallet-owner',
  templateUrl: './wallet-owner.page.html',
  styleUrls: ['./wallet-owner.page.scss'],
})
export class WalletOwnerPage implements OnInit {
  currency: any;
  profileData: any = {};
  isAlertOpen = false;
  withdrawalRequestModel: any = {
    amount: "",
    note: "",
  }
  submitted: any = false;
  transactionData: any = [];
  moment: any = moment;

  totalPages: any;
  page: any = 1;
  limit: any = 10;
  currentdata: any = [];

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
    this.getProfile();
    this.getTransaction()
  }

  goBack() {
    this.navCtrl.back();
  }

  Close() {
    this.isAlertOpen = false;
  }

  myRequest() {
    this.navCtrl.navigateForward(['/my-request-owner'])
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.currentdata.length === this.limit) {
      this.page = this.page + 1;
      this.getTransaction(event)
    } else {
      event.target.complete();
    }
  }

  getTransaction(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    this.currentdata = [];
    const data = {
      page: this.page,
      limit: this.limit,
    }
    this.service.getTransaction(data).subscribe(
      (res: any) => {
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        if (res?.status) {
          this.totalPages = res.data.pagination.totalPages;
          this.currentdata = res.data.data;
          this.transactionData = this.transactionData.concat(this.currentdata);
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
          this.profileData = res.data;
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

  createWalletRequest(withdrawalRequestForm: any) {
    if (withdrawalRequestForm.form.invalid) {
      this.submitted = true
      return
    }

    const data = {
      amount: this.withdrawalRequestModel?.amount,
      note: this.withdrawalRequestModel?.note,
    }

    this.common.showLoading();
    this.service.createWalletRequest(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.success) {
          this.isAlertOpen = false;
          this.submitted = false;
          this.common.presentToaster('Request submitted successfully')
          this.withdrawalRequestModel = {
            amount: "",
            note: "",
          }
        } else {
          this.common.presentToaster(res.data?.message)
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
