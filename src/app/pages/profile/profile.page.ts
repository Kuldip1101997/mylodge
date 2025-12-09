import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { SearchCountryField, CountryISO, PhoneNumberFormat } from 'ngx-intl-tel-input';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { FileViewer } from "@capacitor/file-viewer";

@Component({
  standalone: false,
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef<HTMLInputElement>;
  selectedFile: File | null = null;
  fileOpenUrl: any = "";

  profileModel: any = {
    username: "",
    email: "",
    // phone: "",
    phone: {
      e164Number: ''
    },
    address: "",
    pincode: "",
    ID_name: "",
  }
  submitted: any = false;
  isEdit: any = false;
  profileData: any = {};

  itiInstance: any;
  separateDialCode = false;
  PhoneNumberFormat = PhoneNumberFormat;
  CountryISO = CountryISO;
  SearchCountryField = SearchCountryField;
  preferredCountries: CountryISO[] = [CountryISO.UnitedStates, CountryISO.UnitedKingdom];

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getProfile();
  }

  goBack() {
    this.navCtrl.back();
  }

  async changefieldValue(iti: any) {
    this.itiInstance = iti;
  }

  getProfile() {
    this.common.showLoading();
    this.service.getProfile().subscribe(
      (res: any) => {
        this.common.hideLoading();
        if (res?.status) {
          this.profileData = res.data;
          this.profileModel = {
            username: res.data.username,
            email: res.data.email,
            phone: res.data.phone_obj,
            address: res.data.address,
            pincode: res.data.pincode,
            ID_name: res.data.ID_name,
          }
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

  updateProfile(profileForm: any) {
    if (profileForm.form.invalid) {
      this.submitted = true
      return
    }

    if (this.fileOpenUrl === '') {
      this.common.presentToaster('state ID, Passport or Driver License is required')
      return
    }

    const data = {
      username: this.profileModel?.username,
      email: this.profileModel?.email,
      phone: this.profileModel?.phone?.e164Number,
      phone_obj: this.profileModel?.phone,
      address: this.profileModel?.address,
      pincode: this.profileModel?.pincode,
      status: "Completed",
      ID_pdf: this.fileOpenUrl,
      ID_name: this.profileModel?.ID_name,
    }

    this.common.showLoading();
    this.service.updateProfile(data).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.submitted = false;
        this.getProfile()
        this.isEdit = false
        // this.common.presentToaster(res?.data?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click(); // This will open the hidden input
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      const data = new FormData()
      data.append('file', this.selectedFile, this.selectedFile.name);
      this.common.showLoading();
      this.service.fileupload(data).subscribe(
        (res: any) => {
          this.common.hideLoading();
          if (res?.status) {
            this.fileOpenUrl = res?.data?.secure_url;
            this.common.presentToaster(res?.data?.message);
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

  async openDocument() {
    window.open(this.profileData.ID_pdf, '_black');
    // await FileViewer.openDocumentFromLocalPath({
    //   path: this.profileData.ID_pdf,
    // });
  }

}
