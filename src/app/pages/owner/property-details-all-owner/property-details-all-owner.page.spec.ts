import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PropertyDetailsAllOwnerPage } from './property-details-all-owner.page';

describe('PropertyDetailsAllOwnerPage', () => {
  let component: PropertyDetailsAllOwnerPage;
  let fixture: ComponentFixture<PropertyDetailsAllOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertyDetailsAllOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
