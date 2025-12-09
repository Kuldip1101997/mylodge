import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
declare var google: any;

import { SearchCountryField, CountryISO, PhoneNumberFormat } from 'ngx-intl-tel-input';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

import { countryCode } from 'src/app/countryCode';

@Component({
  standalone: false,
  selector: 'app-property-details-owner',
  templateUrl: './property-details-owner.page.html',
  styleUrls: ['./property-details-owner.page.scss'],
})
export class PropertyDetailsOwnerPage implements OnInit {
  propertyDetailsModel: any = {
    ownername: "",
    propertytype: "",
    address: "",
    phone: {
      e164Number: ''
    },
    price: "",
    rentduedate: "",
    lateFee: "",
    amountFee: "",
    description: "",
    image: [],
    neighbourdescription: "",
    amenities: [],
    utilities: [],
    maxGuest: "",
  }
  submitted: any = false;
  userDetail: any;

  ameneties: any = [];
  utilitiess: any = [];

  selectameneties = [
    { name: "TV", value: "Flatscreen TV", icon: "/icon1.png" },
    { name: "Fridge", value: "fridge", icon: "/icon5.png" },
    { name: "Washing", value: "washiing machine", icon: "/icon9.png" },
    { name: "Fireplace", value: "fireplace", icon: "/icon2.png" },
    { name: "Kettle", value: "kettle", icon: "/icon6.png" },
    { name: "Dryer", value: "dryer", icon: "/icon10.png" },
    { name: "Phone", value: "phone", icon: "/icon3.png" },
    { name: "Coffee", value: "coffee machine", icon: "/icon7.png" },
    { name: "Iron", value: "iron", icon: "/icon11.png" },
    { name: "Computer", value: "computer", icon: "/icon4.png" },
    { name: "Dishes", value: "dishes", icon: "/icon8.png" },
    { name: "Wardrobe", value: "wardrobe", icon: "/icon12.png" },
  ];

  selectutilities = [
    { name: "Electricity bill", value: "Electricity bill", fee: 0 },
    { name: "Water bill", value: "Water bill", fee: 0 },
    { name: "Internet", value: "Internet", fee: 0 },
    { name: "Parking", value: "Parking", fee: 0 },
  ];

  showLocation: any = false;
  GoogleGeocoder: any;
  autocompleteItems: any;
  GoogleAutocomplete: any;
  location: any = {};

  itiInstance: any;
  separateDialCode = false;
  SearchCountryField = SearchCountryField;
  CountryISO = CountryISO;
  PhoneNumberFormat = PhoneNumberFormat;
  preferredCountries: CountryISO[] = [CountryISO.UnitedStates, CountryISO.UnitedKingdom];

  slug: any;
  slugName: any;

  selectRentduedate = Array.from({ length: 31 }, (_, index) => index + 1);

  allContryCode: any = [];
  maxLength: any = 10;

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    if (google) {
      this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
      this.GoogleGeocoder = new google.maps.Geocoder();
    }

    this.route.queryParams.subscribe((params: any) => {
      this.slug = params.slug;
      if (this.slug) {
        this.getBySlugAndUpdate();
      }
    })

    this.allContryCode = countryCode;
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  getBySlugAndUpdate() {
    this.common.showLoading();
    this.service.getPropertyById(this.slug).subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res.status) {
          this.slugName = res?.data?.slug;

          this.propertyDetailsModel = {
            ownername: res?.data?.ownername,
            propertytype: res?.data?.propertytype,
            address: res?.data?.address,
            phone: res?.data.phone_obj,
            price: res?.data?.price,
            rentduedate: res?.data?.rentduedate,
            lateFee: res?.data?.lateFee,
            description: res?.data?.description,
            image: res?.data?.image.map((f: any) => { return { imageUrl: f } }),
            neighbourdescription: res?.data?.neighbourdescription,
            amenities: res?.data?.amenities.map((f: any) => f.name),
            utilities: res?.data?.utilities.map((f: any) => f.name),
            maxGuest: res?.data?.maxGuest,
          }
        }
        this.ameneties = res?.data?.amenities;
        this.utilitiess = res?.data?.utilities;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  selectedameneties(e: any) {
    this.ameneties = this.selectameneties.filter((f: any) => e.includes(f.name))
  }

  selectedUtilities(e: any) {
    this.utilitiess = this.selectutilities.filter((f: any) => e.includes(f.name));
  }

  selectedUtilitiesFee(e: any, f: any) {
    if (f.fee === null) {
      const d = f.fee = 0;
    }
  }

  async SelectSearchResult(e: any) {
    // console.log(e)
    this.propertyDetailsModel.address = e.description
    this.showLocation = false
    this.GoogleGeocoder.geocode({ 'address': e.description }, (res: any) => {
      // console.log(res)
      // console.log(res[0].geometry.location.lat())
      this.location = {
        lat: res[0].geometry.location.lat(),
        lng: res[0].geometry.location.lng(),
        addressDescription: e.description
      }
    })
  }

  UpdateSearchResults(e: any) {
    if (this.propertyDetailsModel.address == '') {
      this.autocompleteItems = [];
      return;
    }
    this.GoogleAutocomplete.getPlacePredictions({ input: e },
      (predictions: any, status: any) => {
        // console.log(predictions)
        // console.log(status)
        this.showLocation = true
        this.autocompleteItems = predictions;
        // console.log("location========", this.autocompleteItems)
      });
  }

  async changefieldValue(iti: any) {
    this.itiInstance = iti;
    if (iti.dialCode) {
      const d = this.allContryCode.find((f: any) => f.dial_code === iti.dialCode);
      this.maxLength = d.phoneLength[0]
      // console.log(d)
    }
  }

  removeImage(item: any) {
    this.propertyDetailsModel.image = this.propertyDetailsModel.image.filter((f: any) => f !== item)
  }

  takePicture = async () => {
    const image: any = await Camera.getPhoto({
      quality: 50,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt
    });

    // console.log(image)
    const response = await fetch(image.webPath);
    const blob = await response.blob();
    const imageUrl = image.webPath;
    const fileType = blob?.type.split('/')[1];

    // console.log(response)

    if (!['jpeg', 'png', 'jpg'].includes(fileType)) {
      this.common.presentToaster('Invalid file type. Only JPG, JPEG, and PNG are allowed.')
      return;
    }

    const fileSizeKB = blob.size / 1024;
    const fileSizeMB = fileSizeKB / 1024;

    // console.log(fileSizeMB)

    if (fileSizeMB > 2) {
      this.common.presentToaster('The image size exceeds the 2 MB limit. Please select a smaller image.')
      return;
    }
    const name = `${new Date().getTime()}.${fileType}`;


    const reader: any = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result.split(',')[1];
      // console.log(base64Data)
      this.propertyDetailsModel.image.push({
        blob,
        imageUrl,
        name,
        base64Data: `data:${blob?.type};base64,${base64Data}`

      })
      // console.log(this.propertyDetailsModel.image)
    };
    reader.readAsDataURL(blob);
  };

  preview(propertyDetailsForm: any) {
    if (propertyDetailsForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.propertyDetailsModel.phone === null) {
      this.common.presentToaster("Phone Number is required")
      return;
    }

    if (this.propertyDetailsModel?.rentduedate === '') {
      this.common.presentToaster("Rent due date is required")
      return;
    }

    if (this.propertyDetailsModel?.image?.length === 0) {
      this.common.presentToaster("Upload Image is required")
      return;
    }

    if (this.propertyDetailsModel?.amenities?.length === 0) {
      this.common.presentToaster("Amenities is required")
      //Please select  an item"
      return;
    }

    if (this.propertyDetailsModel?.utilities?.length === 0) {
      this.common.presentToaster("Utilities is required")
      return;
    }

    const data = {
      user: this.userDetail?._id,
      ownername: this.propertyDetailsModel.ownername,
      propertytype: this.propertyDetailsModel.propertytype,
      location: this.location,
      address: this.propertyDetailsModel.address,
      phone: this.propertyDetailsModel.phone,
      price: this.propertyDetailsModel.price,
      rentduedate: this.propertyDetailsModel.rentduedate,
      lateFee: this.propertyDetailsModel.lateFee,
      description: this.propertyDetailsModel.description,
      image: this.propertyDetailsModel.image,
      neighbourdescription: this.propertyDetailsModel.neighbourdescription,
      amenities: this.ameneties,
      utilities: this.utilitiess,
      maxGuest: this.propertyDetailsModel.maxGuest,
    };

    localStorage.setItem("propertyDetail", JSON.stringify(data));
    if (!this.slug) {
      this.navCtrl.navigateForward(['/property-booking-owner'])
    }
    if (this.slug) {
      this.navCtrl.navigateForward(['/property-booking-owner'], {
        queryParams: { slug: this.slugName },
      });
    }
  }
}
