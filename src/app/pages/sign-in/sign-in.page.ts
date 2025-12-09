import { Component, OnInit } from '@angular/core';
import { NavController, Platform } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import OneSignal from 'onesignal-cordova-plugin';

@Component({
  standalone: false,
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
})
export class SignInPage implements OnInit {
  signinModel: any = {
    email: '',
    password: '',
  }
  submitted: any = false;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private platform: Platform,
  ) { }

  ngOnInit() {
  }

  forgottenPassword() {
    this.navCtrl.navigateForward(['/forgot-password'])
  }

  signUp() {
    this.navCtrl.navigateForward(['/sign-up'])
  }

  privacyPolicyPage() {
    window.open('https://mylodge.cloud/Privacy', '_black');
    // this.navCtrl.navigateForward(['/privacy-policy'])
  }

  termsAndConditionsPage() {
    window.open('https://mylodge.cloud/terms-of-service', '_black');
    // this.navCtrl.navigateForward(['/terms-and-conditions'])
  }

  async login(signinForm: any) {
    if (signinForm.form.invalid) {
      this.submitted = true
      return
    }
    // console.log(this.platform.is('android'))
    let data: any = {
      username: this.signinModel.email,
      password: this.signinModel.password,
    }
    if (this.platform.is('android') || this.platform.is('ios')) {
      data.player_id = await OneSignal.User.pushSubscription.getIdAsync();
      data.device_token = await OneSignal.User.pushSubscription.getTokenAsync();
    }
    this.common.showLoading();
    this.service.login(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false;
          this.common.presentToaster('You are successfully logged in')
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('userDetail', JSON.stringify(res.data))
          if (res?.data?.type === 'TANANT') {
            this.navCtrl.navigateRoot(['/tabs/home'])
          }
          if (res?.data?.type === 'OWNER') {
            this.navCtrl.navigateRoot(['/tabs/home-owner'])
          }
          this.signinModel = {
            email: '',
            password: '',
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
