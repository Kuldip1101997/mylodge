import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
})
export class AccountPage implements OnInit {
  openalert = false;
  deleteAccountpopup = false;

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
  userDetail: any;
  langSelected: any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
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
    this.navCtrl.navigateForward(['/profile'])
  }

  historyPage() {
    this.navCtrl.navigateForward(['/history'])
  }

  contactPage() {
    this.navCtrl.navigateForward(['/contact'])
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
