import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PropertyBookingOwnerPage } from './property-booking-owner.page';

describe('PropertyBookingOwnerPage', () => {
  let component: PropertyBookingOwnerPage;
  let fixture: ComponentFixture<PropertyBookingOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertyBookingOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
