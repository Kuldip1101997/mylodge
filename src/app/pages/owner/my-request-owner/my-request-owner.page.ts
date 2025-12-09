import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-my-request-owner',
  templateUrl: './my-request-owner.page.html',
  styleUrls: ['./my-request-owner.page.scss'],
})
export class MyRequestOwnerPage implements OnInit {
  walletRequestData: any = [];
  moment: any = moment;
  currency: any;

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
    this.getWalletRequest();
  }

  goBack() {
    this.navCtrl.back();
  }

  getWalletRequest() {
    this.common.showLoading();
    this.service.getWalletRequest().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res?.success) {
          this.walletRequestData = res.data;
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
}
