import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpcommingBookingCardPage } from './upcomming-booking-card.page';

describe('UpcommingBookingCardPage', () => {
  let component: UpcommingBookingCardPage;
  let fixture: ComponentFixture<UpcommingBookingCardPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UpcommingBookingCardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
