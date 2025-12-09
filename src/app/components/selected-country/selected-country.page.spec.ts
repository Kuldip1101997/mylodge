import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectedCountryPage } from './selected-country.page';

describe('SelectedCountryPage', () => {
  let component: SelectedCountryPage;
  let fixture: ComponentFixture<SelectedCountryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectedCountryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
