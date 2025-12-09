import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-contact-owner',
  templateUrl: './contact-owner.page.html',
  styleUrls: ['./contact-owner.page.scss'],
})
export class ContactOwnerPage implements OnInit {
  contactModel: any = {
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  }
  submitted: any = false;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  createGetIntouch(contactForm: any) {
    if (contactForm.form.invalid) {
      this.submitted = true
      return
    }

    const data = {
      firstName: this.contactModel?.firstName,
      lastName: this.contactModel?.lastName,
      email: this.contactModel?.email,
      message: this.contactModel?.message,
    }

    this.common.showLoading();
    this.service.createGetIntouch(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false;
          this.common.presentToaster('Message send successfuly!')
          this.contactModel = {
            firstName: "",
            lastName: "",
            email: "",
            message: "",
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
