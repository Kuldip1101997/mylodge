import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import * as moment from 'moment';

@Component({
  standalone: false,
  selector: 'app-report-issue-tenant',
  templateUrl: './report-issue-tenant.page.html',
  styleUrls: ['./report-issue-tenant.page.scss'],
})
export class ReportIssueTenantPage implements OnInit {
  reportIssuesModel: any = {
    repairItem: "",
    description: "",
    image: [],
  };
  submitted: any = false;
  userDetail: any;
  reportIssuesData: any = {};
  reportIssuesOpen = false;
  bookId: any;
  moment: any = moment;
  reportByBookIdData: any = [];
  width: any = window.screen.width - 40;
  propertyByIdData: any = {};
  propertyId: any;
  maxImageSize: any = 5;
  maintenenceList: any = [
    {
      name: "Electricity"
    },
    {
      name: "Plumbing"
    },
    {
      name: "Air Conditionner"
    },
    {
      name: "Kitchen"
    },

    {
      name: "Bathroom"
    },
    {
      name: "Living room"
    },
    {
      name: "Bedroom"
    },
  ]

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.bookId = params.bookId;
      this.propertyId = params.propertyId
      // if (params?.item) {
      //   this.reportIssuesData = JSON.parse(params?.item)
      // }
      if (this.bookId) {
        this.getReportByBookId();
      }
      // if (this.propertyId) {
      //   this.getPropertyById()
      // }
      if (this.propertyId) {
        this.getPropertyByIdWithApp();
      }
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

  getPropertyByIdWithApp() {
    this.common.showLoading();
    this.service.getPropertyByIdWithApp(this.propertyId).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.propertyByIdData = res?.data;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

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

  reportIssuesClose() {
    this.reportIssuesOpen = false;
  }

  removeImage(item: any) {
    this.reportIssuesModel.image = this.reportIssuesModel.image.filter((f: any) => f !== item)
  }

  takePicture = async () => {
    const image: any = await Camera.getPhoto({
      quality: 60,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt,
    });

    const response = await fetch(image.webPath);
    const blob = await response.blob();
    const imageUrl = image.webPath;
    const fileType = blob?.type.split('/')[1];

    if (!['jpeg', 'png', 'jpg'].includes(fileType)) {
      this.common.presentToaster('Invalid file type. Only JPG, JPEG, and PNG are allowed.')
      return;
    }

    const fileSizeKB = blob.size / 1024;
    const fileSizeMB = fileSizeKB / 1024;

    if (fileSizeMB > this.maxImageSize) {
      this.common.presentToaster('The image size exceeds the 1 MB limit. Please select a smaller image.')
      return;
    }
    const name = `${new Date().getTime()}.${fileType}`;
    this.reportIssuesModel.image.push({
      blob,
      imageUrl,
      name
    })

    const reader: any = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result.split(',')[1];
    };
    reader.readAsDataURL(blob);
  };

  submitIssue(reportIssuesForm: any) {
    if (this.reportIssuesModel?.repairItem === '') {
      this.common.presentToaster("Please select an item")
      return;
    }

    if (reportIssuesForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.reportIssuesModel?.image?.length === 0) {
      this.common.presentToaster("Upload Image is required")
      return;
    }

    const data = new FormData();
    data.append('user', this.userDetail?._id,);
    data.append('property', this.propertyByIdData?._id);
    data.append('amenitiesText', this.reportIssuesModel?.repairItem,);
    data.append('messageIssue', this.reportIssuesModel?.description,);
    data.append('status', "Pending",);
    data.append('booking', this.bookId);

    if (this.reportIssuesModel?.image && this.reportIssuesModel?.image.length > 0) {
      this.reportIssuesModel?.image.forEach((file: any) => {
        data.append("image", file.blob, file.name);
      });
    }
    // return
    this.common.showLoading();
    this.service.createReport(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false;
          this.reportIssuesOpen = false;
          if (this.bookId) {
            this.getReportByBookId();
          }
          // this.common.presentToaster('You are successfully logged in')
          this.reportIssuesModel = {
            repairItem: "",
            description: "",
            image: [],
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
        this.common.presentToaster(err?.error?.data?.message);
      }
    );
  }
}
