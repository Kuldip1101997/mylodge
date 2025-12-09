import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicSlides, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';

@Component({
  standalone: false,
  selector: 'app-property-booking-owner',
  templateUrl: './property-booking-owner.page.html',
  styleUrls: ['./property-booking-owner.page.scss'],
})
export class PropertyBookingOwnerPage implements OnInit {
  swiperModules = [IonicSlides];
  options: any = {
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      bulletClass: 'swiper-pagination-bullet swiper-pagination-testClass',
    },
  };
  propertyDetailList: any;
  currency: any;
  userDetail: any;
  slug: any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.currency = this.common.currency;

    this.route.queryParams.subscribe((params: any) => {
      this.slug = params.slug;
    })
  }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    const propertyDetail = localStorage.getItem("propertyDetail");
    if (propertyDetail) {
      this.propertyDetailList = JSON.parse(propertyDetail)
    }

    this.getBlobData()
  }


  async getBlobData() {
    this.propertyDetailList?.image.forEach(async (element: any) => {
      if (element.base64Data) {
        const response = await fetch(element.base64Data);
        element.blob = await response.blob();
      }
    });
  }



  createProperty() {
    const data = new FormData();
    data.append('user', this.userDetail?._id);
    data.append('ownername', this.propertyDetailList?.ownername);
    data.append('propertytype', this.propertyDetailList?.propertytype);
    data.append('price', this.propertyDetailList?.price);
    data.append('rentduedate', this.propertyDetailList?.rentduedate);
    data.append('lateFee', this.propertyDetailList?.lateFee);
    data.append('description', this.propertyDetailList?.description);
    data.append('maxGuest', this.propertyDetailList?.maxGuest);
    data.append('neighbourdescription', this.propertyDetailList?.neighbourdescription);
    data.append('phone', this.propertyDetailList?.phone.e164Number);
    data.append('phone_obj', JSON.stringify(this.propertyDetailList?.phone));
    data.append('utilities', JSON.stringify(this.propertyDetailList?.utilities));

    if (this.propertyDetailList?.location) {
      data.append('locationType', "Point");
      data.append('address', this.propertyDetailList?.address);
      data.append('locationLongitude', this.propertyDetailList?.location?.lng);
      data.append('locationLatitude', this.propertyDetailList?.location?.lat);
    }
    if (this.propertyDetailList.amenities && this.propertyDetailList.amenities.length > 0) {
      this.propertyDetailList.amenities.forEach((amenity: any, index: any) => {
        data.append(`amenities[${index}][name]`, amenity.name || "");
        data.append(`amenities[${index}][value]`, amenity.value || "");
        data.append(`amenities[${index}][icon]`, amenity.icon || "");
      });
    }

    if (this.propertyDetailList.image && this.propertyDetailList.image.length > 0) {
      this.propertyDetailList.image.forEach((amenity: any, index: any) => {
        data.append(`image`, amenity.blob, amenity.name);
      });
    }

    this.common.showLoading();
    this.service.createProperty(data).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          if (res?.error?.data.message) {
            this.common.presentToaster(res?.error?.data.message);
          } else {
            this.common.presentToaster(res?.data.message);
            localStorage.removeItem('propertyDetail')
            this.navCtrl.navigateForward(['/tabs/home-owner'])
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


  updateProperty() {
    const data = new FormData();
    data.append('user', this.userDetail?._id);
    data.append('ownername', this.propertyDetailList?.ownername);
    data.append('propertytype', this.propertyDetailList?.propertytype);
    data.append('price', this.propertyDetailList?.price);
    data.append('rentduedate', this.propertyDetailList?.rentduedate);
    data.append('lateFee', this.propertyDetailList?.lateFee);
    data.append('description', this.propertyDetailList?.description);
    data.append('maxGuest', this.propertyDetailList?.maxGuest);
    data.append('neighbourdescription', this.propertyDetailList?.neighbourdescription);
    data.append('phone', this.propertyDetailList?.phone.e164Number);
    data.append('phone_obj', JSON.stringify(this.propertyDetailList?.phone));
    data.append('utilities', JSON.stringify(this.propertyDetailList?.utilities));

    if (this.propertyDetailList?.location) {
      data.append('locationType', "Point");
      data.append('address', this.propertyDetailList?.address);
      data.append('locationLongitude', this.propertyDetailList?.location?.lng);
      data.append('locationLatitude', this.propertyDetailList?.location?.lat);
    }
    if (this.propertyDetailList.amenities && this.propertyDetailList.amenities.length > 0) {
      this.propertyDetailList.amenities.forEach((amenity: any, index: any) => {
        data.append(`amenities[${index}][name]`, amenity.name || "");
        data.append(`amenities[${index}][value]`, amenity.value || "");
        data.append(`amenities[${index}][icon]`, amenity.icon || "");
      });
    }

    if (this.propertyDetailList.image && this.propertyDetailList.image.length > 0) {
      this.propertyDetailList.image.forEach((amenity: any, index: any) => {
        if (amenity.base64Data) {
          data.append(`image`, amenity.blob, amenity.name);
        }
      });
    }

    // if (this.propertyDetailList.utilities && this.propertyDetailList.utilities.length > 0) {
    //   this.propertyDetailList.utilities.forEach((amenity: any, index: any) => {
    //     console.log(amenity)
    //     data.append(`utilities[${index}][name]`, amenity.name || "");
    //     data.append(`utilities[${index}][value]`, amenity.value || "");
    //   });
    // }

    this.common.showLoading();
    this.service.updateProperty(data, this.slug).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          if (res?.error?.data.message) {
            this.common.presentToaster(res?.error?.data.message);
          } else {
            this.common.presentToaster('The property has been updated successfully.');
            localStorage.removeItem('propertyDetail')
            this.navCtrl.navigateForward(['/tabs/home-owner'])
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
