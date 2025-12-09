import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { CommonService } from 'src/app/common.service';

@Component({
  standalone: false,
  selector: 'app-account-owner',
  templateUrl: './account-owner.page.html',
  styleUrls: ['./account-owner.page.scss'],
})
export class AccountOwnerPage implements OnInit {
  openalert = false;
  deleteAccountpopup = false;
  userDetail: any;
  langSelected: any;

  alertButtons = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }

    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.SignOut() }
    },
  ];

  alertButtonss = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }
    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.SignOut() }
    },
  ];

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private translate: TranslateService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    const lng = localStorage.getItem('transLang');
    this.langSelected = lng || 'fr'
  }

  handleChange(lang: any) {
    this.langSelected = lang
    this.translate.use(lang);
    localStorage.setItem('transLang', lang);
  }

  userProfilePage() {
    this.navCtrl.navigateForward(['/profile-owner'])
  }

  walletPage() {
    this.navCtrl.navigateForward(['/wallet-owner'])
  }

  historyPage() {
    this.navCtrl.navigateForward(['/history-owner'])
  }

  contactPage() {
    this.navCtrl.navigateForward(['/contact-owner'])
  }

  async logOut() {
    this.openalert = true;
    this.alertButtons = [
      {
        text: await this.common.returnTranslate('No'),
        cssClass: 'alert-button-cancel',
        handler: () => { this.openalert = false }

      },
      {
        text: await this.common.returnTranslate('Yes'),
        cssClass: 'alert-button-confirm',
        handler: () => { this.SignOut() }
      },
    ];
  }

  async deleteAccount() {
    this.deleteAccountpopup = true;
    this.alertButtonss = [
      {
        text: await this.common.returnTranslate('No'),
        cssClass: 'alert-button-cancel',
        handler: () => { this.openalert = false }
      },
      {
        text: await this.common.returnTranslate('Yes'),
        cssClass: 'alert-button-confirm',
        handler: () => { this.SignOut() }
      },
    ];
  }

  SignOut() {
    localStorage.removeItem('token')
    localStorage.removeItem('userDetail')
    this.navCtrl.navigateRoot(['/sign-in']);
  }
}
