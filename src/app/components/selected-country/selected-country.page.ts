import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonService } from 'src/app/common.service';
import { countryCode } from 'src/app/countryCode';

@Component({
  standalone: false,
  selector: 'app-selected-country',
  templateUrl: './selected-country.page.html',
  styleUrls: ['./selected-country.page.scss'],
})
export class SelectedCountryPage implements OnInit {
  @Input() isAlertOpen: boolean | any = false;
  @Output() onClose: EventEmitter<any> = new EventEmitter();
  @Output() onSubmit: EventEmitter<any> = new EventEmitter();
  selectedContryModel: any = {
    country: "",
  }
  allContryCode: any = [];
  config: any = {
    // displayFn: (item: any) => { return item.hello.world; }, //to support flexible text displaying for each item
    displayKey: "dialWithContry", //if objects array passed which key to be displayed defaults to description
    search: true, //true/false for the search functionlity defaults to false,
    height: '200px', //height of the list so that if there are more no of items it can show a scroll defaults to auto. With auto height scroll will never appear
    placeholder: 'Select Country', // text to be displayed when no item is selected defaults to Select,
    customComparator: () => { },// a custom function using which user wants to sort the items. default is undefined and Array.sort() will be used in that case,
    limitTo: 0, // number thats limits the no of options displayed in the UI (if zero, options will not be limited)
    moreText: 'more', // text to be displayed whenmore than one items are selected like Option 1 + 5 more
    noResultsFound: 'No results found!', // text to be displayed when no items are found while searching
    searchPlaceholder: 'Search', // label thats displayed in search input,
    searchOnKey: 'dialWithContry', // key on which search should be performed this will be selective search. if undefined this will be extensive search on all keys
    clearOnSelection: false,// clears search criteria when an option is selected if set to true, default is false
    inputDirection: 'ltr', // the direction of the search input can be rtl or ltr(default)
    // selectAllLabel: 'Select all', // label that is displayed in multiple selection for select all
    enableSelectAll: false, // enable select all option to select all available items, default is false
  };
  selectedContry: any = {};
  submitted: any = false;

  constructor(
    private common: CommonService,
  ) {
    this.allContryCode = countryCode;
  }

  ngOnInit() {
  }

  Close() {
    this.onClose.emit()
  }

  selectionChanged(e: any) {
    this.selectedContry = e.value.dial_code
  }

  submit() {
    if (!this.selectedContryModel?.country?.dialWithContry) {
      this.common.presentToaster('Country is required.');
      return
    }
    this.onSubmit.emit(this.selectedContryModel)
    this.selectedContryModel = {
      country: "",
    }
  }
}
