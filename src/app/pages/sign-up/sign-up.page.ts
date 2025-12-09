import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
})
export class SignUpPage implements OnInit {
  activeButton: any = 'TANANT';
  signUpModel: any = {
    name: "",
    email: "",
    password: "",
    checkbox: false,
  }
  submitted: any = false;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  tanantOwnerBtn(type: any) {
    this.activeButton = type;
  }

  signIn() {
    this.navCtrl.navigateForward(['/sign-in'])
  }

  privacyPolicyPage() {
    window.open('https://mylodge.cloud/Privacy', '_black');
    // this.navCtrl.navigateForward(['/privacy-policy'])
  }

  termsAndConditionsPage() {
    window.open('https://mylodge.cloud/terms-of-service', '_black');
    // this.navCtrl.navigateForward(['/terms-and-conditions'])
  }

  signUp(signUpForm: any) {
    if (signUpForm.form.invalid) {
      this.submitted = true
      return
    }

    const data = {
      username: this.signUpModel.name,
      email: this.signUpModel.email,
      password: this.signUpModel.password,
      update_me: this.signUpModel.checkbox,
      type: this.activeButton
    }
    this.common.showLoading();
    this.service.signUp(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res.success) {
          this.submitted = false;
          this.common.presentToaster('Congratulations! Your sign-up process was successful.')
          this.navCtrl.navigateRoot(['/sign-in'])
          this.signUpModel = {
            name: "",
            email: "",
            password: "",
            checkbox: false,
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
