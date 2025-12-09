import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-issue-resolved-owner',
  templateUrl: './issue-resolved-owner.page.html',
  styleUrls: ['./issue-resolved-owner.page.scss'],
})
export class IssueResolvedOwnerPage implements OnInit {
  userDetail: any;
  bookId: any;
  reportId: any;
  moment: any = moment;
  reportByBookIdData: any = [];
  width: any = window.screen.width - 40;
  propertyByIdData: any = {};
  propertyId: any;
  openalert = false;

  alertButtons = [
    {
      text: 'No',
      cssClass: 'alert-button-cancel',
      handler: () => { this.openalert = false }

    },
    {
      text: 'Yes',
      cssClass: 'alert-button-confirm',
      handler: () => { this.submitIssue(this.reportId); }
    },
  ];

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.bookId = params.bookId;
      this.reportId = params.reportId
      // this.propertyId = params.propertyId

      if (this.bookId) {
        this.getReportByBookId();
      }
      // if (this.propertyId) {
      //   this.getPropertyById()
      // }
    });
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    };
  }

  goBack() {
    this.navCtrl.back();
  }

  // getPropertyById() {
  //   this.common.showLoading();
  //   this.service.getPropertyById(this.propertyId).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       console.log(res);
  //       this.propertyByIdData = res?.data;
  //       // this.common.presentToaster(res?.message)
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }

  getReportByBookId() {
    this.common.showLoading();
    this.service.getReportByBookId(this.bookId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          this.reportByBookIdData = res.data;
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

  async issueResolvedOpen(id: any) {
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
        handler: () => { this.submitIssue(id); }
      },
    ];
  }

  submitIssue(id: any) {
    const data = {
      status: "Completed",
    };

    this.common.showLoading();
    this.service.resolveReportId(data, id).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.success) {
          this.openalert = false
          if (this.bookId) {
            this.getReportByBookId();
          }
          if (res?.message) {
            this.common.presentToaster(res?.message);
          }
          if (res?.error?.data.message) {
            this.common.presentToaster(res?.error?.data.message);
          }
        } else if (res?.error?.data.message) {
          this.common.presentToaster(res?.error?.data.message);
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
