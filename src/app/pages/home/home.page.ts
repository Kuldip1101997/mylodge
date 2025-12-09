import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
declare var google: any;

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  propertyData: any = [];
  isAlertOpen = false;
  locationModel: any = {
    address: "",
    checkindate: "",
    checkoutdate: "",
    guest: "",
  }
  propertyBySearchData: any = [];
  submitted: any = false;
  location: any = {};
  showLocation: any = false;
  GoogleGeocoder: any;
  autocompleteItems: any;
  GoogleAutocomplete: any;

  currentdata: any = [];
  limit: any = 10;
  page: any = 1;
  totalPages: any;

  userDetail: any;

  today = new Date().toISOString().split("T")[0];

  currentdatas: any = [];
  limits: any = 10;
  pages: any = 1;
  totalPagess: any;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) {
    if (google) {
      this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
      this.GoogleGeocoder = new google.maps.Geocoder();
    }
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }

    this.getProperty();
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    // if (this.totalPages > this.page) {
    //   this.page = this.page + 1;
    //   this.getProperty(event)
    // } else {
    //   event.target.complete();
    // }

    if (this.locationModel.address) {
      if (this.totalPagess > this.pages) {
        console.log(this.totalPagess, this.pages)
        this.pages = this.pages + 1;
        this.getPropertyBysearchQuery(event)
      } else {
        event.target.complete();
      }
    } else {
      if (this.currentdata.length === this.limit) {
        this.page = this.page + 1;
        this.getProperty(event)
      } else {
        event.target.complete();
      }
    }
  }

  getProperty(event?: any) {
    if (!event) {
      this.common.showLoading();
    }
    this.currentdata = []
    const data = {
      page: this.page,
      limit: this.limit,
    }
    this.service.getProperty(data).subscribe(
      (res: any) => {
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        this.totalPages = res.data.totalPages;
        this.currentdata = res.data.properties;
        this.propertyData = this.propertyData.concat(this.currentdata);
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  filterPage() {
    this.isAlertOpen = true;
  }

  Close() {
    this.isAlertOpen = false;
  }

  async SelectSearchResult(e: any) {
    // console.log(e)
    this.locationModel.address = e.description;
    this.showLocation = false;
    this.GoogleGeocoder.geocode({ 'address': e.description }, (res: any) => {
      this.location = {
        lat: res[0].geometry.location.lat(),
        lng: res[0].geometry.location.lng()
      }
    })
  }

  UpdateSearchResults(e: any) {
    // console.log(e)
    if (this.locationModel.address == '') {
      this.autocompleteItems = [];
      return;
    }
    this.GoogleAutocomplete.getPlacePredictions({ input: e },
      (predictions: any, status: any) => {
        this.showLocation = true
        this.autocompleteItems = predictions;
      });
  }

  filterApi(locationForm: any) {
    if (locationForm.form.invalid) {
      this.submitted = true
      return
    }
    this.pages = 1
    this.getPropertyBysearchQuery()
  }

  getPropertyBysearchQuery(event?: any) {
    let query: any = {};

    if (this.location?.lat && this.location?.lng) {
      query.location = JSON.stringify({
        longitude: this.location.lng,
        latitude: this.location.lat,
      });
    }

    if (this.locationModel.checkindate && this.locationModel.checkoutdate) {
      query.checkindate = this.locationModel.checkindate;
      query.checkoutdate = this.locationModel.checkoutdate;
    }

    if (this.locationModel.guest > 1) {
      query.maxGuest = this.locationModel.guest;
    }

    if (this.pages && this.limits) {
      query.page = this.pages;
      query.limit = this.limits;
    }

    const queryString = new URLSearchParams(query).toString();

    // this.propertyData = [];

    this.currentdatas = [];
    if (!event) {
      this.common.showLoading();
    }
    this.service.getPropertyBysearchQuery(queryString).subscribe(
      async (res: any) => {
        console.log(res);
        if (event) {
          event.target.complete();
        } else {
          this.common.hideLoading();
        }
        if (res?.status) {
          this.submitted = false;
          this.isAlertOpen = false;
          this.totalPagess = res.totalPages;
          this.currentdatas = res.data;
          this.propertyData = this.propertyData.concat(this.currentdatas);
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  Reset() {
    this.locationModel = {
      address: "",
      checkindate: "",
      checkoutdate: "",
      guest: "",
    }
  }

  ResetAddress() {
    this.locationModel = {
      address: "",
    }
    this.getProperty();
  }

}
