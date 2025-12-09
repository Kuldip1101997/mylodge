import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  standalone: false,
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
})
export class OrdersPage implements OnInit {
  upcommingBookingData: any = [];
  userDetail: any;
  isAlertOpen = false;
  rescheduleData: any = {};
  currency: any;
  createBooking: any = {
    guest: 1,
    checkindate: "",
    checkoutdate: "",
    rentduedate: "",
  }
  submitted: any = false;
  today = new Date().toISOString().split("T")[0];
  moment: any = moment;
  reportIssuesOpen = false;
  reportIssuesModel: any = {
    repairItem: "",
    description: "",
    image: [],
  };
  reportIssuesData: any = {};

  currentdata: any = [];
  limit: any = 10;
  page: any = 1;
  totalPages: any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    this.currency = this.common.currency;
  }

  ngOnInit() { }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    if (this.userDetail?._id) {
      // this.upcommingBooking()
      this.getUpcommingBookingWeb();
    }
  }

  Close() {
    this.isAlertOpen = false;
  }

  reportIssuesClose() {
    this.reportIssuesOpen = false;
  }

  onReschedule(e: any) {
    this.rescheduleData = e;
    this.isAlertOpen = true;
    this.createBooking = {
      guest: this.rescheduleData?.guest,
      checkindate: moment(this.rescheduleData?.checkindate).format("YYYY-MM-DD"),
      checkoutdate: moment(this.rescheduleData?.checkoutdate).format("YYYY-MM-DD"),
      rentduedate: moment(this.rescheduleData?.rentduedate).format("YYYY-MM-DD"),
    }
  }

  onReportIssues(e: any) {
    this.reportIssuesData = e;
    this.reportIssuesOpen = true;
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

    if (fileSizeMB > 1) {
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
    data.append('property', this.reportIssuesData?.property?._id,);
    data.append('amenitiesText', this.reportIssuesModel?.repairItem,);
    data.append('messageIssue', this.reportIssuesModel?.description,);
    data.append('status', "Pending",);
    data.append('booking', this.reportIssuesData?._id);
    // data.append('image', '');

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
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (this.totalPages > this.page) {
      this.page = this.page + 1;
      this.getUpcommingBookingWeb(event)
    } else {
      event.target.complete();
    }
  }

  getUpcommingBookingWeb(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    if (this.page === 1) {
      this.upcommingBookingData = [];
    }
    this.currentdata = []
    const data = {
      page: this.page,
      limit: this.limit,
    }
    this.service.getUpcommingBookingWeb(this.userDetail?._id, data).subscribe(
      (res: any) => {
        console.log(res)
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        // this.upcommingBookingData = res.data.data;

        this.totalPages = res.data.pagination.totalPages;
        this.currentdata = res.data.data;
        this.upcommingBookingData = this.upcommingBookingData.concat(this.currentdata);
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  // upcommingBooking() {
  //   this.common.showLoading();
  //   this.service.upcommingBooking(this.userDetail?._id).subscribe(
  //     (res: any) => {
  //       this.common.hideLoading();
  //       this.upcommingBookingData = res.data;
  //       // this.common.presentToaster(res?.message)
  //     },
  //     (err) => {
  //       this.common.hideLoading();
  //       console.log(err);
  //       this.common.presentToaster(err?.error?.message);
  //     }
  //   );
  // }

  updateBookingById(createBookingForm: any) {
    if (createBookingForm.form.invalid) {
      this.submitted = true
      return
    }

    const data = {
      guest: this.createBooking?.guest,
      checkindate: this.createBooking?.checkindate,
      checkoutdate: this.createBooking?.checkoutdate,
      rentduedate: this.createBooking?.rentduedate,
    };

    this.common.showLoading();
    this.service.updateBookingById(data, this.rescheduleData?._id).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.submitted = false;
          this.createBooking = {
            guest: 1,
            checkindate: "",
            checkoutdate: "",
            rentduedate: "",
          }
          this.isAlertOpen = false;
          if (this.userDetail?._id) {
            // this.upcommingBooking()
            this.getUpcommingBookingWeb();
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
