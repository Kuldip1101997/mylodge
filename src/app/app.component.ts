import { Component } from '@angular/core';
import { register } from 'swiper/element/bundle';
import { SafeArea } from 'capacitor-plugin-safe-area';
import { TranslateService } from '@ngx-translate/core';
import OneSignal from 'onesignal-cordova-plugin';
import { Platform } from '@ionic/angular';

register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  language: any;

  constructor(
    private translate: TranslateService,
    private platform: Platform,
  ) {
    this.platform.ready().then(() => {
      this.OneSignalInit();
    });
    this.language = localStorage.getItem('transLang');
    if (this.language && this.language != 'undefined') {
      this.translate.setDefaultLang(this.language);
    } else {
      localStorage.setItem('transLang', 'fr');
      this.translate.setDefaultLang('fr');
    }

    SafeArea.getStatusBarHeight().then(({ statusBarHeight }) => {
      console.log(statusBarHeight, 'statusbarHeight');
      document.documentElement.style.setProperty(
        `--safe-area-inset-top`,
        `${statusBarHeight}px`,
      );
    });


  }

  OneSignalInit() {

    OneSignal.Debug.setLogLevel(6);
    // Initialize with your OneSignal App ID
    OneSignal.initialize("fa6b05a3-067d-4d4b-9bca-9a169cf4ae9f");
    // Use this method to prompt for push notifications.
    // We recommend removing this method after testing and instead use In-App Messages to prompt for notification permission.
    OneSignal.Notifications.requestPermission(false).then((accepted: boolean) => {
      console.log("User accepted notifications: " + accepted);
    });
  }
}
